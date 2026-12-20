# Change Log

## [6.4.0]
 - Fix #base error when referencing a file with unknown language
 - Fix #base definitions not normalizing paths correctly
 - Fix #base code actions
 - Fix not reading sequential documentation comments
 - Fix autocompletion when line contains a comment
 - Fix formatter not quoting tokens that include a double quote character
 - Fix file without extension reading inside VPKs
 - Fix JSONToVDF command incorrectly printing number and boolean types
 - Fix Import #base templates into current popfile command sometimes inserting Templates block outside WaveSchedule
 - Fix Wave Status Preview crash when reading empty `Squad` or `RandomChoice`
 - VGUI:
   - Fix Chatscheme definitions
 - VMT:
   - Fix diagnostics case sensitivity
   - Fix #base autocompletion not correctly reading nested folders
 - HUD Animations:
   - Fix missing canonical key diagnostics
 - Experimental WASM formatter:
   - Fix crash when formatting document with syntax errors
   - Add error handling

## [6.3.1]
 - Fix "Copy image" context menu items slow performance
 - [Popfile] Fix Import #base templates into current popfile command

## [6.3.0]
 - [VGUI] Add document linked editing provider for `fieldName`
 - [Popfile] Add `Checkpoint` unreachable diagnostic
 - [Experimental WASM formatter] Add support for parsing multiline values

## [6.2.0]
 - Experimental WASM formatter:
   - VDF:
     - Add support for `vscode-vdf.*.format.quotes` `"preserve"`
     - Fix not reading double conditional
     - Fix not inserting newline after object when using `vscode-vdf.*.format.insertNewlineBeforeObjects`
   - HUD Animations:
     - Fix syntax error caused by conditional or comment before open brace
     - Fix float parsing

## [6.1.0]
 - Add experimental WASM formatter which can be enabled by setting `vscode-vdf.useExperimentalWASMFormatter` to `true`
 - [Popfile] Add TFBot sapper server crash diagnostic

## [6.0.6]
 - [VGUI] Fix crash caused by `scripts/hudanimations_manifest.txt`
 - [VGUI] Fix crash caused by `resource/sourcescheme.res` or `resource/chatscheme.res`
 - [Popfile] Suppress `invalid-reference` diagnostics for unknown conditionals
 - [Popfile] Fix not reading BSP `ChangeBotAttributes`

## [6.0.5]
 - Fix error when sometimes closing and opening a non-workspace file
 - [Popfile] Enable `ClassIcon` diagnostics in `robot_*.pop` files
 - [Popfile] Fix diagnostic message for `ClassIcon` diagnostics inside `Template` references
 - [Popfile] Allow suppressing `Where` `invalid-value` diagnostic with unknown conditional

## [6.0.4]
 - [Popfile] Fix syntax highlighting
 - [Popfile] Fix `StartWaveWarningSound` false positive `unknown-attribute` diagnostic

## [6.0.3]
 - Fix autocompletion documentation images
 - [Popfile] Fix false positive `unknown-attribute` diagnostic for `Squad` key with unknown conditional
 - [Popfile] Fix multiplying surrounding double quotes for `Item` autocompletion

## [6.0.2]
 - Use `vscode-vdf.<language>.format.tabs` configuration for autocompletion automatic value insertion whitespace
 - [Popfile] Fix `unknown-event` diagnostic for unknown conditionals
 - [Popfile] Fix `wavespawn-softlock` diagnostic for `Support` `Limited` WaveSpawns

## [6.0.1]
 - Fix values autocompletion
 - [Popfile] Fix WaveSpawn autocompletion
 - [Popfile] Fix workspace popfiles relative path

## [6.0.0]
 - Consolidate all language servers into single VDF Language Server
 - Update `vscode-languageclient` and `vscode-languageserver` to version 11.0.0
 - Restart VDF Language Server on `vscode-vdf.teamFortress2Folder` folder change
 - Restart VDF Language Server on workspace folders change
 - Add autocompletion automatic value insertion
 - Fix autocompletion double quotes insertion
 - Fix document links initial load performance
 - Fix memory leak caused by editor decorations
 - Fix memory leak caused by language server crash
 - Update Copy Key/Value Path To Clipboard command:
   - Allow in VMT files
   - Fix broken path on Windows
   - Fix token quoting
 - VGUI:
   - Add support for `game_sounds_manifest.txt` and `game_sounds_*.txt` files
   - Add readonly support for `items_game.txt`
   - Add support for `resource/gamemenu.res`
   - Fix error when opening `untitled:` files
   - Fix crash when `resource/clientscheme.res` has cyclic `#base`
   - Fix not correctly removing VGUI element references
   - Fix HUD animations manifest files slow performance
 - Popfile:
   - Add BSP support for `VMF_IOPARAM_STRING_DELIMITER` to fix `unknown-event` false positive diagnostics
   - Skip validating `Template` events in non `mvm_*.pop` files
   - Skip validating `ClassIcon` values in non `mvm_*.pop` files
   - Fix `ItemName` autocompletion sometimes not working
   - Fix not loading empty Template definitions
   - Fix Wave Status Preview codeLens sometimes being in the correct position
   - Fix not adding template references inside Mission blocks
   - Fix `ClassIcon` diagnostics slow performance
   - Fix `WaveSpawn` autocompletion not suggesting multiple spawner blocks
   - Fix TF2 VScript Support extension message link failing in VSCodium (Thanks [@ocet247](https://github.com/ocet247))
   - VScript:
     - Add support for Go to definition
     - Add support for Find References
     - Add support for document links
 - HUD Animations:
   - Add signature help provider
   - Add automatic HUD Animations file detection
   - Fix not loading workspace definitions from hudanimations_manifest.txt files
   - Fix references not being correctly removed
   - Fix autocompletion for Animate statements not using Linear interpolator

## [5.12.3]
 - Fix extension activation failing in VSCodium
 - Improve error logging

## [5.12.2]
 - Update minimum VSCode to `^1.110.0`

## [5.12.1]
 - Fix crash in VSCodium
 - [Popfile] Fix missing #base files preventing Wave Status Preview to load

## [5.12.0]
 - Add `#base` referencing directory diagnostic
 - Improve file system directory reading performance
 - VMT:
   - Add file system support for BSP packed assets
 - Popfile:
   - Add BSP packed assets support for `ClassIcon` diagnostics
   - Update Popfile entities when adding or removing BSP files
   - Wave Status Preview:
     - Improve load time

## [5.11.1]
 - [Popfile] Fix entities loading

## [5.11.0]
 - Fix `#base` key autocompletion inserting `##base` when accepting partial completion
 - Fix error in empty `#base` document links
 - Popfile:
   - Add file system support for BSP packed assets
   - Wave Status Preview:
     - Fix placement of mission support icons

## [5.10.3]
 - Improve performance of `#base` autocompletion
 - [Popfile] Fix `ClassIcon` partial autocompletion not working
 - [Popfile] Fix "Fix all issues of kind" code action not working for `Item` and `ItemName` key diagnostics

## [5.10.2]
 - [Popfile] Fix embedded VScript features

## [5.10.1]
 - Fix Template merging in Wave Status Preview

## [5.10.0]
 - Add suport for reading ambient #base files
 - Fix crash when updating extension
 - Fix file system provider error in VSCode Web
 - VGUI:
   - Add workspace folders to file system
 - Popfile:
   - Add `FixedRespawnWaveTime` to `WaveSchedule` autocompletion
   - Add dynamic attributes to `EventChangeAttributes` autocompletion
   - Add support for multiple `Tags` in `TFBot` autocompletion
   - Add duplicate Template definition diagnostic
   - Remove deprecated `BehaviorModifiers` value `Idler`
   - Remove deprecated `Checkpoint` value `No`
   - Fix definition provider not supporting Wave `Sound`
   - Fix `Default` event allowing all `TFBot` attributes
   - Fix incorrect `EventChangeAttributes` `duplicate-key` diagnostic
   - Fix false positive `duplicate-key` diagnostics when using conditionals
   - Fix crash caused by invalid Templates
   - Defer `unknown-event` diagnostics in #base Template definitions until template is referenced
   - Improve performance of `missing-vtf-flags` diagnostics
   - Wave Status Preview:
     - Fix not recalculating RandomChoice blocks when editing referenced Templates or Missions

## [5.9.1]
 - [Popfile] Add Add unknown conditional code action to unknown event diagnostics

## [5.9.0]
 - Fix crash caused by missing #base files
 - Fix formatter not quoting values that include control characters
 - Remove formatter formatting inside comments
 - Update minimum VSCode to `^1.110.0`
 - HUD Animations:
   - Add invalid interpolator diagnostic
 - Popfile:
   - Add unknown event diagnostic for `EventChangeAttributes`
   - Add autocompletion for `EventChangeAttributes` events
   - Add mission information and starting currency to Wave Status Preview
   - Fix Wave Status Preview always recalculating RandomChoice blocks
 - VMT:
   - Fix diagnostics
   - Enable autocompletion for `LightmappedGeneric` and `VertexlitGeneric`

## [5.8.2]
 - Revert autocompletion items double quotes change

## [5.8.1]
 - Add "Copy Image" context menu item to VTF editor
 - Fix autocompletion items not surrounding text with double quotes
 - Fix crash when handling client errors
 - [VGUI] Add support for `chatscheme.res`
 - [Popfile] Update `ItemName` autocompletion to only suggest TFBot owned items
 - [Popfile] Fix definition provider not supporting Template items
 - [Popfile] Fix "Copy image" context menu item error in Wave Status Preview
 - [Popfile] Fix memory leak in Wave Status Preview

## [5.8.0]
 - Fix not suggesting enum values
 - Fix false positive file not found diagnostic when using `\` separators
 - Fix crash caused by "Fix all issues of kind" code action
 - Popfile:
   - Add inlay hints and autocompletion for `"attach particle effect"` ([#85](https://github.com/cooolbros/vscode-vdf/issues/85))
   - Add colour picker for `"set item tint RGB 2"`
   - Add ItemName unowned Item diagnostic and code action ([#84](https://github.com/cooolbros/vscode-vdf/issues/84))
   - Only show Wave Status Preview codelens in mission popfiles
   - Fix false positive diagnostic and add autocompletion for sound scripts ([#67](https://github.com/cooolbros/vscode-vdf/issues/67))
   - Fix false positive file not found diagnostic when using sound chars
   - Fix Items not having documentation
   - Fix incorrect duplicate Templates block diagnostic
   - Fix Add conditional to unknown key code action not working inside spawner blocks
   - Fix not suggesting paints

## [5.7.10]
 - Fix alert when `vscode-vdf.teamFortress2Folder` is empty

## [5.7.9]
 - Fix Language Status Item warning when `vscode-vdf.teamFortress2Folder` is empty

## [5.7.8]
 - Add support for VTF image format `BGRX8888`
 - Ignore `vscode-vdf.teamFortress2Folder` if empty

## [5.7.7]
 - [Popfile] Fix Support label not expanding image width in Wave Status Preview

## [5.7.6]
 - Fix definition hovers showing definitions from #base files
 - [VGUI] Fix image related diagnostics
 - [VGUI] Improve workspace error handling
 - [Popfile] Use `Wave 666` label for Popfiles with `EventPopfile` `Halloween` in Wave Status Preview
 - [Popfile] Add `language` option for Wave Status Preview

## [5.7.5]
 - Improve logging

## [5.7.4]
 - [VGUI] Fix crashed caused by invalid document links

## [5.7.3]
 - [Popfile] Fix false positive syntax error for multiline values

## [5.7.2]
 - Fix extension activation failing in VSCode Web
 - Fix `Popfile: List Class Icons` command in VSCode Web

## [5.7.1]
 - Add setting to disable strict Popfile diagnostics (`vscode-vdf.popfile.diagnostics.strict`)
 - Fix Popfile Add unknown conditional code action insert position for double quoted values

## [5.7.0]
 - Add documentation comments support for definitions
 - Add cyclic #base diagnostic
 - Fix formatter not quoting tokens that start with control characters
 - Fix #base definitions not being correctly removed
 - Update minimum VSCode to `^1.105.0`
 - VGUI:
   - Add inlay hints for `o` wide/tall
   - Add definition provider for clientscheme definitions in clientscheme files
   - Add links for clientscheme CustomFontFiles string fonts
   - Add inlay hints for clientscheme CustomFontFiles range values
 - Popfile:
   - Add unknown keys diagnostics
   - Fix using incorrect BSP version for some custom maps
   - Add `InitWaveOutput` to `Wave` autocompletion
   - [Wave Status Preview] Fix Squad/RandomChoice Tank background

## [5.6.0]
 - Fix VPK reading on Linux
 - [Popfile] Add command to list ClassIcons in Popfile (`Popfile: List Class Icons`) ([#64](https://github.com/cooolbros/vscode-vdf/issues/64))
 - [Popfile] Fix crash caused by missing Signature Help provider
 - [Popfile] Fix not replacing `` ` `` characters in embedded VScript

## [5.5.7]
 - Fix VTF flags becoming incorrect when edited
 - Popfile:
   - Add TFBot key to Mission block autocompletion
   - Fix root autocompletion
   - Fix crash caused by autocompletion
   - Wave Status Preview:
     - Fix Support Tanks being placed in normal wave ([#88](https://github.com/cooolbros/vscode-vdf/issues/88), [#89](https://github.com/cooolbros/vscode-vdf/issues/89))
     - Fix not adding Attributes to existing icons
     - Fix Support WaveSpawns with TotalCount 0 not showing
     - Fix Support WaveSpawns causing incorrect progress bar progress
     - Fix waves with 0 robots causing incorrect progress bar progress

## [5.5.6]
 - Add support for VTF image formats: `RGB888BlueScreen` and `BGR888BlueScreen`
 - [Popfile] Fix Wave Status Preview not loading when map skybox uses an unsupported VTF image format

## [5.5.5]
 - [Popfile] Add embedded Squirrel support (autcompletion, hover, signature help) for `RunScriptCode`
 - [Popfile] Fix incorrect attributes when using `EventChangeAttributes` in Wave Status Preview
 - [Popfile] Recommend `ocet247.tf2-vscript-support` for embedded Squirrel

## [5.5.4]
 - [Popfile] Add context menu items "Save image as..." and "Copy image" to Wave Status Preview
 - [Popfile] Fix unknown keys causing incorrect spawn counts in Wave Status Preview
 - [Popfile] Fix performance issues caused by "ClassIcon ... does not set VTF flag" diagnostics

## [5.5.3]
 - Fix BGR888 VTFs not displaying in VTF editor
 - Fix console spam
 - [VGUI] Fix workspace references not including `scripts` folder
 - [Popfile] Add Wave Status Preview
 - [Popfile] Fix useless-squad false positive diagnostic inside RandomChoice
 - [Popfile] Fix "Fix all issues of type" code action not working for "ClassIcon ... does not set VTF flag" diagnostics

## [5.5.2]
 - Fix crash when Steam or Team Fortress 2 are not installed

## [5.5.1]
 - Fix crash on Linux
 - Add Language Status items

## [5.5.0]
 - Add automatic Team Fortress 2 installation detection (Thanks [@james-ssh](https://github.com/James-SSH) for Linux support)
 - Add autocompletion parent element type fallback ([#52](https://github.com/cooolbros/vscode-vdf/issues/52))
 - Update VTF Viewer to reload when file changes
 - Add support for `surfaceproperties_*.txt`
 - Fix autocompletion not suggesting values when no whitespace is after key
 - Fix crash caused by code actions ([#61](https://github.com/cooolbros/vscode-vdf/issues/61))
 - Fix "process is not defined" crash in VSCode Web
 - Fix some document symbols missing conditional
 - Fix not always starting VMT Language Server
 - Fix being unable to read root directory in VPKs
 - VGUI:
   - Add support for `blueimage`, `redimage` image links
 - HUD Animations:
   - Add autocompletion for `SetVisible` visible
   - Add autocompletion for `SetInputEnabled` elements, enabled
   - Add autocompletion for conditionals ([#66](https://github.com/cooolbros/vscode-vdf/issues/66))
   - Fix event names autocompletion being lower case ([#77](https://github.com/cooolbros/vscode-vdf/issues/77))
   - Fix element and event completions having duplicate entries
 - Popfile:
   - Fix WaveSpawns not being scoped to Waves ([#47](https://github.com/cooolbros/vscode-vdf/issues/47))
   - Add `ClassIcon` missing "No Mipmap" and "No Level Of Detail" diagnostic ([#62](https://github.com/cooolbros/vscode-vdf/issues/62))
   - Fix folding not including default folding ranges ([#53](https://github.com/cooolbros/vscode-vdf/issues/53))
   - Allow `Tag` to be multiline (Thanks [@Brain-dawg](https://github.com/Brain-dawg))
   - Add `Tag` maximum buffer size diagnostic (Thanks [@Brain-dawg](https://github.com/Brain-dawg))
   - Add duplicate key diagnostics
   - Fix Wave currency decorations not using last `TotalCurrency`
   - Fix `Import #base templates into current popfile` command:
     - Fix not including templates referenced inside `Mission`, `Squad`, and `RandomChoice` blocks ([#43](https://github.com/cooolbros/vscode-vdf/issues/43))
     - Merge templates in #base files
     - Ignore templates declared in `robot_standard.pop`, `robot_giant.pop`, `robot_gatebot.pop` ([#69](https://github.com/cooolbros/vscode-vdf/issues/69))
 - VMT:
   - Fix header completion items inserting `WaveSchedule`
   - Add autocompletion for `$additive`, `$model`, `$nocull`, `$no_fullbright`, `$phong`, `$ssbump`
   - Add image link keys

## [5.4.4]
 - Fix extension activation failing in VSCode Web
 - Fix always starting VMT Language Server
 - Fix false positive diagnostics when value has unknown conditional
 - Fix conditionals autocompletion sometimes inserting incorrect `[` and `]`
 - [Popfile] Fix crash when BSP entity does not have `TeamNum`

## [5.4.3]
 - [Popfile] Add support `Where` enum values (`Ahead`, `Behind`, `Anywhere`, `""`)
 - [Popfile] Remove invalid-value diagnostic for `StartingPathTrackNode` values
 - [Popfile] Add support for `ClosestPoint`

## [5.4.2]
 - [Popfile] Fix false positive `Where` diagnostic for some `info_player_teamspawn` entities
 - [Popfile] Fix crash when `info_player_teamspawn` does not have `targetname`

## [5.4.1]
 - [Popfile] Remove invalid-value diagnostic for `Target` values
 - [Popfile] Update `Target` values autocompletion to suggest all entity types

## [5.4.0]
 - Add command to select `Team Fortress 2` folder using folder browser (`vscode-vdf.selectTeamFortress2Folder`)
 - Add support for animated VTFs in VTF Editor
 - Fix not reading files correctly from single archive VPKs
 - Fix not reading directories correctly inside custom folder
 - VGUI:
   - Add text edit option for enum inlay hints
   - Fix syntax highlighting for values that contain backslashes or escaped double quotes
   - Fix image hover not showing for suffixed keys
 - Popfile:
   - Add support for BSP values: `Where`, `Target`, `StartingPathTrackNode`
   - Add support for `Sound` key
   - Add autocompletion for `Param` key
   - Add autocompletion for `Delay` key ([#58](https://github.com/cooolbros/vscode-vdf/pull/58), Thanks [Windolon](https://github.com/Windolon))
   - Fix syntax highlighting for `Where` values with comments

## [5.3.1]
 - Remove unnecessary files from bundle

## [5.3.0]
 - Update minimum VSCode version to `^1.97.0`
 - Add image hovers
 - Add image autocompletion previews
 - Fix autocompletion returning incorrect files when searching parent directories (`..`)
 - Fix formatter inserting newline at incorrect position when using `insertNewlineBeforeObjects`
 - Add code action to fix all issues of same type
 - VGUI:
   - Add inlay hints for enum numbers and language token references
   - Add language token values to autocompletion documentation
   - Add `activeimage` and `inactiveimage` image keys
 - Popfile:
   - Add wave currency to wave number decorations
   - Suggest `ItemName` inside ItemAttributes block
   - Add autocompletion for `Item` and `ItemName` values
   - Fix not suggesting `Where` in WaveSpawn blocks where Where is already present

## [5.2.0]
 - Fix publish of 5.1.0

## [5.1.0]
 - Fix crashed caused by URIs not beginning with a slash character
 - [Popfile] Add ItemAttributes missing ItemName diagnostic
 - [HUD Animations] Fix recomputing links for every request

## [5.0.0]
 - Add new reactive text documents system (Fixes some `#base` related diagnostics not updating)
 - Add new standalone VTF Editor
 - Enable VTF Editor in VSCode web
 - Add restart language server commands
 - Read `FileSystem`.`SearchPaths` from gameinfo.txt (Fixes all file not found false positives)
 - Fix references from #base files not being correctly removed
 - Fix VPK file system case insensitivity
 - Fix extension not activating for VPK files
 - Add support for `gameinfo.txt`, `chapterbackgrounds.txt` and `game_sounds_*.txt`
 - Fix Uri parser ignoring files or folders that start with `#` (#26)
 - Fix VDF keys autocompletion for lines that are not empty (#48)
 - Update minimum VSCode to `^1.95.0`
 - VGUI:
   - Add snippets
   - Add scheme colours reference support for `selectedcolor`, `titlebarfgcolor`, `unselectedcolor`
   - Add scheme borders reference support for `activeborder_override`, `normalborder_override`
   - Add language tokens reference support for `tooltip`, `button_token`, `desc_token`
   - Add image links for `image_armed`, `image_default`, `image_name`, `image_selected`
   - Add values support for `wrap`, `centerwrap`, `mouseinputenabled`, `scaleImage`
   - Add sound links for `sound_armed`
   - Add model links for `modelname`
 - HUD Animations:
   - Fix `SetInputEnabled` and `SetVisible` not referencing VGUI elements
 - Popfile:
   - Add embedded squirrel syntax highlighting support
   - Add inlay hints for Paint colours for `"set item tint RGB"`
   - Add auto completion for Paint colours for `"set item tint RGB"`
   - Allow multiple `Where` keys in autocompletion (#51)
   - Add Wave number decorations (#41)
   - Only allow multiline strings for the `Param` key (Fixes syntax error positions being not accurate)
   - Fix syntax highlighting for `#base` statement followed by a comment (#27)
   - Add RunScriptCode `Param` value max length diagnostic (#29)
   - Read attributes for `CharacterAttributes` and `ItemAttributes` from `items_game.txt` (#32)
   - Add sound links for `DoneWarningSound`, `FirstSpawnWarningSound`, `LastSpawnWarningSound`, `StartWaveWarningSound`
   - Add Squad with 1 subkey diagnostic (#33)
   - Add SpawnCounter greater than MaxActive softlock diagnostic (#34)
   - Add WaitForAllSpawned/WaitForAllDead WaveSpawn with Support 1 diagnostic (#35)
   - Fix autocompletion for `EventChangeAttributes`
   - Enable `"Import #base templates into current popfile"` in VSCode web
 - VMT:
   - Add support for `$detail` links (#37)

## [4.6.0]
 - Add support for nav keys (`navUp`, `navDown`, `navLeft`, `navRight`, `navToRelay`)
 - Disable element reference warnings for empty string values
 - Fix formatter error when file does not end with a newline
 - Improve performance of `"set item tint rgb"` colour picker
 - Add support for complex conditionals (e.g. `[$english || $spanish]`)
 - Fix obfuscated diagnostic codes
 - Add more expected values in parse errors

## [4.5.0]
 - Support multiline strings when formatting Popfiles
 - Fix HUD animations files not parsing correctly

## [4.4.0]
 - Allow multiline strings in Popfiles and VGUI language files
 - Add support for `StopAnimation`, `SetFont`, `SetTexture` and `SetString` animation commands
 - Fix not checking VGUI specific warnings
 - Fix scheme references in scheme files not updating
 - Exclude current file from #base file autocompletion items
 - Fix HUD Animations file labels
 - Fix conditional events incorrectly being declared as unreachable
 - Fix false positive warnings for HUD animations events that are defined in other files
 - Add support for escape characters in strings in VDF syntax highlighting
 - Include `appmanifest_*.acf` files
 - Update `Copy Key/Value Path To Clipboard` command to exclude file header
 - Update `Copy Key/Value Path To Clipboard` command to always copy the result to the clipboard

## [4.3.0]
 - Add support for `mod_textures.txt`
 - Fix crash related to document links
 - Add support for conditional events in HUD animations
 - Add code action for `textAlignment` values
 - Various fixes
 - Add key/values

## [4.2.2]
 - Fix formatting error (#9)

## [4.2.0]
 - Fix document symbols error when using snippets
 - Disable autocompletion in VGUI scheme definition files
 - Add setting to enable/disable autocompletion (`vscode-vdf.[language].suggest.enable`)
 - Updated the localization files

## [4.1.0]
 - Add more Popfile key/values
 - Fix crash when opening Untitled files
 - Fix not suggesting Popfile subtree keys
 - Fix suggesting deleted definitions
 - Improve some warning messages
 - Update Popfile syntax highlighting

## [4.0.2]
 - VTF viewer fix

## [4.0.1]
 - Update Changelog

## [4.0.0]
 - Full release version 3.0.0

## [3.0.0] (Pre-Release)
 - Rewrite: Unify all VDF based languages functionality
 - Add support for VSCode web
 - Add Copy Key/Value path to clipboard command (`VDF: Copy Key/Value Path To Clipboard`)
 - Add Extract VPK file command (`VPK: Extract file to workspace`)
 - Add Import external bot templates into Popfile command (`Popfile: Import #base templates into current popfile`)
 - Add more document links
 - Add setting to update file diagnostics on file save (`vscode-vdf.updateDiagnosticsEvent`)
 - Add VPK file system support
 - Add VTF Viewer/Editor
 - Fix document links error when viewing a git diff
 - Fix VDF diagnostics not detecting missing closing braces at end of file
 - Fix VDF formatter including multiple double quotes when key has a conditional
 - Fix VDF formatter interfering with ASCII comments
 - Remove format VDF command (Use `Format Document` instead)
 - Remove sort VDF command
 - Remove useless hover
 - Update Popfile syntax highlighting
 - Update VDF syntax highlighting

## [2.1.0]
 - Add double quoted tokens support to HUD Animations Language Server
 - Add features to Popfile Language Server
   - Add Colours provider
   - Add Definition/References provider
   - Add Rename provider

## [2.0.1]
 - Update README

## [2.0.0]
 - Add Popfile Language Server

## [1.0.1]
 - Update VDF Formatter

## [1.0.0]
 - Initial release
