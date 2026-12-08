(function (root, factory) {
    var TextToSpeech = factory(root);

    // CommonJS (Node.js, Browserify, webpack, Meteor etc.)
    if (typeof module === "object" && module.exports) {
        module.exports = TextToSpeech;
    }

    // Browser global
    if (root) {
        root.TextToSpeech = TextToSpeech;
    }
})(typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : null, function (root) {

    var TextToSpeech = {
        _lang: ""
      , _voiceId: ""

        /**
         * isSupported
         * Checks if the current environment supports speech synthesis.
         *
         * @name isSupported
         * @function
         * @return {Boolean} `true` if the Web Speech API is available.
         */
      , isSupported: function () {
            return Boolean(
                root
             && root.speechSynthesis
             && typeof root.SpeechSynthesisUtterance === "function"
            );
        }

        /**
         * talk
         * Convert the provided text into speech, using the Web Speech API
         * (`speechSynthesis`) of the browser.
         *
         * @name talk
         * @function
         * @param {Object|String} options The text to speak or an object containing:
         *
         *   - `text` (String): a string that must be converted in speech
         *   - `lang` (String): the language (e.g. `"en-US"`)
         *   - `voiceId` (String|SpeechSynthesisVoice): the voice (or the voice name) to use (alias: `voice`)
         *   - `rate` (Number): the speaking rate (default: `1`)
         *   - `pitch` (Number): the pitch (default: `1`)
         *   - `volume` (Number): the volume, between `0` and `1` (default: `1`)
         *
         * @param {Boolean} notNow If `true`, the speech will not start
         * automatically. Call the `play()` method of the returned object to start it.
         * @return {SpeechSynthesisUtterance} The `SpeechSynthesisUtterance` instance,
         * extended with a `play()` method.
         */
      , talk: function (options, notNow) {

            if (!options) {
                throw new Error("Please provide options.");
            }

            // handle string values
            if (typeof options === "string") {
                options = {
                    text: options
                };
            }

            if (!TextToSpeech.isSupported()) {
                throw new Error("Speech synthesis is not supported in this environment. text-to-speech-js works in browsers supporting the Web Speech API.");
            }

            var thisSpeech = new root.SpeechSynthesisUtterance(String(options.text || ""))
              , language = options.lang || TextToSpeech._lang
              , voice = options.voice || options.voiceId || TextToSpeech._voiceId
              ;

            if (language) {
                thisSpeech.lang = language;
            }

            // find the voice by name
            if (typeof voice === "string") {
                var voices = root.speechSynthesis.getVoices()
                  , voiceName = voice
                  ;
                voice = null;
                for (var i = 0; i < voices.length; ++i) {
                    if (voices[i].name === voiceName || voices[i].voiceURI === voiceName) {
                        voice = voices[i];
                        break;
                    }
                }
            }

            if (voice) {
                thisSpeech.voice = voice;
                if (!language) {
                    thisSpeech.lang = voice.lang;
                }
            }

            if (typeof options.rate === "number") {
                thisSpeech.rate = options.rate;
            }

            if (typeof options.pitch === "number") {
                thisSpeech.pitch = options.pitch;
            }

            if (typeof options.volume === "number") {
                thisSpeech.volume = options.volume;
            }

            // start (or restart) the speech
            thisSpeech.play = function () {
                root.speechSynthesis.speak(thisSpeech);
                return thisSpeech;
            };

            // if not now is false, play it
            if (!notNow) {
                thisSpeech.play();
            }

            // return the utterance object to the user
            return thisSpeech;
        }
    };

    return TextToSpeech;
});
