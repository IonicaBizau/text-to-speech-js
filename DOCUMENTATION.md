## Documentation

You can see below the API reference of this module.

### `isSupported()` <sup><small><kbd>function</kbd></small></sup>

Checks if the current environment supports speech synthesis.

#### Return
- **Boolean** `true` if the Web Speech API is available.

### `talk(options, notNow)` <sup><small><kbd>function</kbd></small></sup>

Convert the provided text into speech, using the Web Speech API (`speechSynthesis`) of the browser.

#### Params
- **Object|String** `options`: The text to speak or an object containing:

  - `text` (String): a string that must be converted in speech
  - `lang` (String): the language (e.g. `"en-US"`)
  - `voiceId` (String|SpeechSynthesisVoice): the voice (or the voice name) to use (alias: `voice`)
  - `rate` (Number): the speaking rate (default: `1`)
  - `pitch` (Number): the pitch (default: `1`)
  - `volume` (Number): the volume, between `0` and `1` (default: `1`)
- **Boolean** `notNow`: If `true`, the speech will not start automatically. Call the `play()` method of the returned object to start it.

#### Return
- **SpeechSynthesisUtterance** The `SpeechSynthesisUtterance` instance, extended with a `play()` method.

