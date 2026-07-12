// Configure Draco + Meshopt decoders so drei's useGLTF can load
// our compressed GLB (KHR_draco_mesh_compression + EXT_texture_webp +
// EXT_meshopt_compression). Must be imported as a side effect before
// any useGLTF call.
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

declare global {
  // eslint-disable-next-line no-var
  var __XARVEA_DRACO_LOADER__: DRACOLoader | undefined;
}

if (!globalThis.__XARVEA_DRACO_LOADER__) {
  const draco = new DRACOLoader();
  // Files served from /draco/ (copied from three/examples/jsm/libs/draco)
  draco.setDecoderPath("/draco/");
  // WASM decoder: smaller payload than the JS fallback.
  draco.setDecoderConfig({ type: "wasm" });

  // Monkey-patch every GLTFLoader instance with the Draco loader + meshopt
  // decoder. drei creates a fresh GLTFLoader per useGLTF call, so we can't
  // just configure one instance — patch the prototype instead.
  // eslint-disable-next-line
  const proto = GLTFLoader.prototype as any;
  const originalSetDraco = proto.setDRACOLoader;
  proto.setDRACOLoader = function setDRACOLoader(loader: DRACOLoader) {
    if (loader && typeof loader.setDecoderPath === "function") {
      // Re-route to /draco/ regardless of what the caller passed in.
      loader.setDecoderPath("/draco/");
      loader.setDecoderConfig({ type: "wasm" });
    }
    return originalSetDraco
      ? originalSetDraco.call(this, loader ?? draco)
      : void 0;
  };

  // Meshopt decoder: assign to the loader prototype so drei picks it up.
  proto.MeshoptDecoder = MeshoptDecoder;

  globalThis.__XARVEA_DRACO_LOADER__ = draco;
}

export {};
