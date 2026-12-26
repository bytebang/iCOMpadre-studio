// Blocks for the ICOM IC-7110, created by Icom.radio() (see radio/icom.js).
//
// The CI-V commands are described in the "IC-7110 CI-V reference guide" (datasheets/radio-docs/IC-7110),
// the page numbers refer to it.
//
// Documentation of the blocks: documentation/radio/ic7110.md

Icom.radio({
  "prefix": "ic7110",
  "name": "IC-7110",
  "address": "BAh",
  "reference": "IC-7110 CI-V reference guide",
  "note": "The blocks are made from the CI-V reference guide, they have not been tested with an IC-7110 yet. " +
          "Please report if something doesn't work.",

  // Frequency & Mode
  "frequency": {"page": 21},
  "modes": {"page": 21, "options": [["LSB", "0x00"], ["USB", "0x01"], ["AM", "0x02"], ["CW", "0x03"], ["RTTY", "0x04"],
                                    ["FM", "0x05"], ["WFM", "0x06"], ["CW-R", "0x07"], ["RTTY-R", "0x08"], ["DV", "0x17"]]},
  "dataMode": {"page": 27},
  "tuningSteps": {"page": 5, "options": [["OFF (10Hz or 1Hz)", "0x00"], ["100Hz", "0x01"], ["500Hz", "0x02"], ["1kHz", "0x03"],
                                         ["5kHz", "0x04"], ["6.25kHz", "0x05"], ["8.33kHz", "0x06"], ["9kHz", "0x07"], ["10kHz", "0x08"],
                                         ["12.5kHz", "0x09"], ["20kHz", "0x10"], ["25kHz", "0x11"], ["50kHz", "0x12"], ["100kHz", "0x13"]]},
  "vfo": {"page": 5, "options": [["VFO A", "0x00"], ["VFO B", "0x01"], ["Main band", "0xD0"], ["Sub band", "0xD1"]]},
  "equalize": {"page": 5, "code": "0xA0", "what": "VFO A and VFO B"},
  "exchange": {"page": 5, "code": "0xB0", "what": "main and sub band"},
  "split": {"page": 5, "options": [["Split on", "0x01"], ["Split off", "0x00"], ["Simplex", "0x10"], ["Duplex -", "0x11"],
                                   ["Duplex +", "0x12"]]},
  "memory": {"page": 5, "min": 0, "max": 99},
  "rit": {"page": 19, "offsetPage": 31},
  "scan": {"page": 5, "options": [["stop", "0x00"], ["programmed/memory", "0x01"], ["programmed", "0x02"], ["ΔF", "0x03"],
                                  ["fine programmed", "0x12"], ["fine ΔF", "0x13"], ["memory", "0x22"], ["select memory", "0x23"],
                                  ["mode select", "0x24"]]},

  // Receiver
  "afLevel": {"page": 5},
  "rfGain": {"page": 5},
  "squelchLevel": {"page": 5},
  "preamp": {"page": 6, "options": [["OFF", "0x00"], ["P.AMP1", "0x01"], ["P.AMP2", "0x02"]],
             "tooltip": "Sets the preamplifier. On 144 and 430 MHz there is only one preamp (P.AMP1 = on)"},
  // 10 dB on VHF/UHF, 20 dB on HF, 50 and 70 MHz
  "attenuator": {"page": 5, "options": [["OFF", "0x00"], ["10 dB", "0x10"], ["20 dB", "0x20"]]},
  "agc": {"page": 6, "options": [["FAST", "0x01"], ["MID", "0x02"], ["SLOW", "0x03"]]},
  "squelchStatus": {"page": 6},
  "toneSquelchStatus": {"page": 6},
  "choices": {"page": 7, "options": ["dsp_filter_type", "notch_width", "digital_squelch", "tone_function", "ssb_tx_bandwidth",
                                     "break_in", "gps_tx_mode"]},

  // Transmit
  "transmit": {"page": 19},
  "rfPower": {"page": 6},
  "micGain": {"page": 6},
  "tone": {"page": 27},
  "compLevel": {"page": 6},
  "tsql": {"page": 27},
  "dtcs": {"page": 27},
  "csql": {"page": 27},

  // Meters
  "sMeter": {"page": 6, "s9": 120, "plus60": 241},
  "swr": {"page": 6, "points": [[0, 1.0], [48, 1.5], [80, 2.0], [120, 3.0]]},
  "powerOutput": {"page": 6, "points": [[0, 0], [143, 50], [213, 100]]},
  "alc": {"page": 6, "points": [[0, 0], [120, 100]]},
  "voltage": {"page": 6, "points": [[0, 0], [13, 10], [241, 16]]},
  "current": {"page": 6, "points": [[0, 0], [96, 10], [241, 25]]},
  "overflow": {"page": 6},
  "compMeter": {"page": 6, "points": [[0, 0], [130, 15], [210, 30]]},

  // CW & Voice
  "cw": {"page": 21},
  "keyingSpeed": {"page": 6},
  "voiceMemory": {"page": 20},
  "announce": {"page": 5},
  "cwPitch": {"page": 6},
  "breakInDelay": {"page": 6},

  // GPS & Time
  "position": {"page": 31, "text": "Reads the position of the internal GPS"},
  "clock": {"page": 12, "date": "0x01, 0x81", "time": "0x01, 0x82"},

  // Settings (the functions are on the pages 6 and 7)
  "functions": {"page": 6, "options": [["Noise Blanker", "0x22"], ["Noise Reduction", "0x40"], ["Auto Notch", "0x41"],
                                       ["Manual Notch", "0x48"], ["Speech Compressor", "0x44"], ["Monitor", "0x45"], ["VOX", "0x46"],
                                       ["Repeater Tone", "0x42"], ["Tone Squelch", "0x43"], ["DTCS", "0x4B"], ["VSC", "0x4C"],
                                       ["Twin Peak Filter", "0x4F"], ["Dualwatch", "0x59"], ["Dial Lock", "0x50"]]},
  "brightness": {"page": 6},
  "power": {"page": 7},
  "levels": {"page": 6, "options": ["nr", "nb", "pbt1", "pbt2", "notch", "monitor", "vox", "antivox"]},
  "menu": {"page": 7}
});
