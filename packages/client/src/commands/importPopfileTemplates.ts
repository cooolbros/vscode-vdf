import type { FileSystemKey } from "common/FileSystemKey"
import { EntryType, type FileSystemMountPoint } from "common/FileSystemMountPoint"
import type { RefCountAsyncDisposableFactory } from "common/RefCountAsyncDisposableFactory"
import { Uri } from "common/Uri"
import { posix } from "path"
import { combineLatest, firstValueFrom, map, NEVER, of, type Observable } from "rxjs"
import type { RangeLike } from "vdf"
import vscode from "vscode"
import type { FileSystemWatcherFactory } from "../FileSystemWatcherFactory"
import { MissionPopfile, PopfileBase, UriSyntaxError } from "../Popfile"
import { VSCodeDocumentGetTextSchema, VSCodePositionSchema, VSCodeRangeSchema } from "../VSCodeSchemas"
import { VirtualFileSystem } from "../VirtualFileSystem/VirtualFileSystem"

export function importPopfileTemplates(teamFortress2Folder$: Observable<Uri>, fileSystemMountPointFactory: RefCountAsyncDisposableFactory<FileSystemKey, FileSystemMountPoint>, fileSystemWatcherFactory: FileSystemWatcherFactory) {
	return async ({ document }: vscode.TextEditor) => {
		try {
			const teamFortress2Folder = await firstValueFrom(teamFortress2Folder$)

			await using fileSystem = await VirtualFileSystem([
				fileSystemMountPointFactory.get({ type: "popfile:bsp", teamFortress2Folder: teamFortress2Folder, popfile: new Uri(document.uri) }),
				fileSystemMountPointFactory.get({ type: "tf2", teamFortress2Folder: teamFortress2Folder }),
			])

			await using popfile = new MissionPopfile(
				new Uri(document.uri),
				of({ getText: (range?: RangeLike) => document.getText(VSCodeDocumentGetTextSchema.decode(range)) }),
				fileSystem,
				fileSystemWatcherFactory,
				NEVER
			)

			const { robotTemplates, popfile: { documentSymbols, base, waveSchedule, templates, referencedTemplates } } = await firstValueFrom(combineLatest({
				robotTemplates: combineLatest(PopfileBase.robot.values().map((path) => fileSystem.resolve(path)).toArray()).pipe(
					map((uris) => new Set(uris.values().filter((entry) => entry.type == EntryType.File).map((entry) => entry.uri.toString()).toArray()))
				),
				popfile: combineLatest({
					documentSymbols: popfile.documentSymbols$,
					base: popfile.base$,
					waveSchedule: popfile.waveSchedule$,
					templates: popfile.templates$,
					referencedTemplates: popfile.referencedTemplates$,
				})
			}))

			if (!base.length) {
				vscode.window.showWarningMessage("#base")
				return
			}

			if (!waveSchedule.documentSymbol) {
				vscode.window.showWarningMessage("WaveSchedule")
				return
			}

			const templatesBlocks = waveSchedule.waveSchedule.get("Templates".toLowerCase()) ?? []
			const templatesBlock = templatesBlocks.at(0)
			const templatesInFile = new Map(templatesBlock?.children?.map((documentSymbol) => [documentSymbol.key.text.toLowerCase(), documentSymbol]))

			const edit = new vscode.WorkspaceEdit()
			const eol = document.eol == vscode.EndOfLine.CRLF ? "\r\n" : "\n"

			// Append KeyValues to existing referenced Templates
			for (const [key, documentSymbol] of templatesInFile) {
				const template = templates.get(key)!
				if (documentSymbol.children != undefined && template.documentSymbols.length > documentSymbol.children.length) {
					edit.replace(
						document.uri,
						VSCodeRangeSchema.decode(documentSymbol.range),
						template.toString(eol).split(eol).map((line, index) => `${index != 0 ? "\t".repeat(2) : ""}${line}`).join(eol)
					)
				}
			}

			const templatesToAdd = new Set(templates.keys())
				.difference(templatesInFile)
				.intersection(referencedTemplates)
				.values()
				.map((key) => templates.get(key)!)
				.filter((template) => !robotTemplates.has(template.uri.toString()))
				.toArray()

			if (templatesToAdd.length > 0) {
				let text = templatesToAdd
					.map((template) => template.toString(eol))
					.reduce((a, b, index) => `${a}${index != 0 ? eol.repeat(2) : ""}${b}`, "")
					.split(eol).map((line) => `${line != "" ? "\t".repeat(2) : ""}${line}`).join(eol)

				const insertPosition = templatesBlock?.children!.at(-1)?.range.end
				if (insertPosition) {
					edit.insert(
						document.uri,
						VSCodePositionSchema.decode(insertPosition),
						`${eol.repeat(2)}${text}`
					)
				}
				else if (templatesBlock?.childrenRange) {
					// Empty Templates block
					edit.insert(
						document.uri,
						VSCodePositionSchema.decode(templatesBlock.childrenRange.start.with({ character: templatesBlock.childrenRange.start.character + "{".length })),
						`${eol}${text}${eol}`
					)
				}
				else {
					text = `${eol}\tTemplates${eol}\t{${eol}${text}${eol}\t}${eol}`

					let position = waveSchedule.documentSymbol.children!.find((documentSymbol, index, obj) =>
						documentSymbol.key.text.toLowerCase() != "Mission".toLowerCase()
						&& documentSymbol.key.text.toLowerCase() != "Wave".toLowerCase()
						&& ["Mission".toLowerCase(), "Wave".toLowerCase()].includes(obj[index + 1]?.key.text.toLowerCase())
					)?.range.end

					if (position) {
						text = `${eol}${text}`
					}
					else {
						position = waveSchedule.documentSymbol.childrenRange!.start.with({ character: waveSchedule.documentSymbol.childrenRange!.start.character + 1 })
					}

					edit.insert(
						document.uri,
						new vscode.Position(position.line, position.character),
						text
					)
				}
			}

			// Remove #base files
			for (const documentSymbol of documentSymbols.values().filter((documentSymbol) => documentSymbol.key.text.toLowerCase() == "#base")) {
				if (!documentSymbol.value || !PopfileBase.robot.has(posix.resolve(`/scripts/population/${documentSymbol.value.text}`).substring(1))) {
					edit.delete(document.uri, VSCodeRangeSchema.decode(documentSymbol.range))
				}
			}

			// Remove rest of Templates blocks
			for (const templateBlock of templatesBlocks.values().drop(1)) {
				edit.delete(document.uri, VSCodeRangeSchema.decode(templateBlock.range))
			}

			await vscode.workspace.applyEdit(edit)
		}
		catch (error) {
			if (error instanceof Error) {
				vscode.window.showErrorMessage(error.message)
				if (error instanceof UriSyntaxError) {
					await vscode.commands.executeCommand("vscode.open", error.uri)
					await Promise.all([
						vscode.commands.executeCommand("revealLine", { lineNumber: error.cause.range.start.line, at: "top" }),
						vscode.commands.executeCommand("workbench.action.problems.focus")
					])
				}
			}
		}
	}
}
