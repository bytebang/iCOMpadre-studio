# iCOMpadre-studio

[![Tests](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/tests.yml)
[![SD card package](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/sdcard.yml/badge.svg?branch=main)](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/sdcard.yml)
[![Online demo and documentation](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/docs.yml)

This is a blockly based IDE for iCOMpadre. Try the [latest version of iCOMpadre Studio](https://bytebang.github.io/iCOMpadre-studio/) online, or read the [user guide](https://bytebang.github.io/iCOMpadre-studio/studio/docs/).

## Deployment

### Install on an SD card

Download **[icompadre-studio.zip](https://github.com/bytebang/iCOMpadre-studio/releases/latest/download/icompadre-studio.zip)** from the [latest release](https://github.com/bytebang/iCOMpadre-studio/releases/latest).

If you want the newest development version instead (this needs a GitHub account):

1. Open the [latest Studio SD card package build on `main`](https://github.com/bytebang/iCOMpadre-studio/actions/workflows/sdcard.yml?query=branch%3Amain+event%3Apush).
2. Select the most recent successful run and download the **`sdcard-studio`** artifact from its *Artifacts* section.

Both ZIP files contain an outer `studio/` folder. Where you extract that folder determines how Studio starts:

* **Studio is the only app:** extract the *contents* of the outer `studio/` folder to the SD card root. Its `index.html` starts Studio automatically; the editor is at `/studio/index.html` and the help at `/docs/`.
* **Several apps:** extract the full ZIP to the SD card root, keeping the outer `studio/` folder. Studio is one app among the others; its preloader is `/studio/index.html`, the editor is `/studio/studio/index.html`, and the help is `/studio/docs/`.


## See it in action

[![iCOMpadre Studio: an RF gain limiter in action](./docs/rfgain-limiter.gif)](./docs/rfgain-limiter.gif)

For development details and instructions on adding radio support, see [DEVELOPING.md](DEVELOPING.md).

# license

The source code is public, but iCOMpadre Studio is not open source. The [license](./sdcard/LICENSE.txt) in short:

- **With an iCOMpadre** you may use the studio without a time limit. It is included in the price of the device.
- **Without a device** you may try it free of charge.
- **New blocks are welcome:** you may change the studio and share your changes privately, e.g. in your radio club. To make them available to everybody, send them as a pull request, so they become part of the studio.
- **Companies need a commercial license** to connect iCOMpadre with their own software or products by using the studio. Lua programs written by hand do not need one. The license is also needed to build the studio into other products, to offer it for other devices or to sell it. Please contact me.
- **Your programs belong to you**, including the Lua code which the studio creates for them.

Blockly and FileSaver.js have [their own licenses](./sdcard/LICENSES-THIRD-PARTY.txt). Version 1.0.0 was published under the AGPLv3 and stays available under it.


# fine print

IMPORTANT: I DO NOT ASSUME ANY RESPONSIBILITY FOR YOUR USE OF THIS SOFTWARE, AND I MAKE NO REPRESENTATIONS ABOUT ITS SAFETY, APPROPRIATENESS, OR USE FOR A PARTICULAR PURPOSE. USE OF THIS SOFTWARE IS AS-IS.

Günther Hutter - OE6GUE
