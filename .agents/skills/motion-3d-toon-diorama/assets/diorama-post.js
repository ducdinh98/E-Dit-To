window.createToonInkPipeline = function createToonInkPipeline(THREE, renderer, scene, camera, width, height) {
  const colorRT = new THREE.WebGLRenderTarget(width, height, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: THREE.HalfFloatType,
    samples: 4
  });

  const normalDepthRT = new THREE.WebGLRenderTarget(width, height, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter
  });
  normalDepthRT.depthTexture = new THREE.DepthTexture(width, height);
  normalDepthRT.depthTexture.type = THREE.UnsignedIntType;

  const normalMat = new THREE.MeshNormalMaterial();

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const inkMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: colorRT.texture },
      uNormal: { value: normalDepthRT.texture },
      uDepth: { value: normalDepthRT.depthTexture },
      uTexel: { value: new THREE.Vector2(1.22 / width, 1.22 / height) },
      uNear: { value: camera.near },
      uFar: { value: camera.far }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uColor;
      uniform sampler2D uNormal;
      uniform sampler2D uDepth;
      uniform vec2 uTexel;
      uniform float uNear;
      uniform float uFar;
      varying vec2 vUv;

      float linDepth(float d) {
        float zN = d * 2.0 - 1.0;
        return (2.0 * uNear * uFar) / (uFar + uNear - zN * (uFar - uNear));
      }

      void main() {
        vec4 col = texture2D(uColor, vUv);

        vec2 o0 = vec2(-uTexel.x, -uTexel.y);
        vec2 o1 = vec2( uTexel.x, -uTexel.y);
        vec2 o2 = vec2(-uTexel.x,  uTexel.y);
        vec2 o3 = vec2( uTexel.x,  uTexel.y);
        vec2 oL = vec2(-uTexel.x, 0.0);
        vec2 oR = vec2( uTexel.x, 0.0);
        vec2 oD = vec2(0.0, -uTexel.y);
        vec2 oU = vec2(0.0,  uTexel.y);

        float dC = linDepth(texture2D(uDepth, vUv).r);
        float d0 = linDepth(texture2D(uDepth, vUv + o0).r);
        float d1 = linDepth(texture2D(uDepth, vUv + o1).r);
        float d2 = linDepth(texture2D(uDepth, vUv + o2).r);
        float d3 = linDepth(texture2D(uDepth, vUv + o3).r);
        float dL = linDepth(texture2D(uDepth, vUv + oL).r);
        float dR = linDepth(texture2D(uDepth, vUv + oR).r);
        float dD = linDepth(texture2D(uDepth, vUv + oD).r);
        float dU = linDepth(texture2D(uDepth, vUv + oU).r);

        float dMax = max(
          max(max(abs(d0 - dC), abs(d1 - dC)), max(abs(d2 - dC), abs(d3 - dC))),
          max(max(abs(dL - dC), abs(dR - dC)), max(abs(dD - dC), abs(dU - dC)))
        );
        float dGrad = dMax / max(0.85, dC);
        float dEdge = smoothstep(0.036, 0.095, dGrad);

        vec3 nC = texture2D(uNormal, vUv).rgb;
        vec3 n0 = texture2D(uNormal, vUv + o0).rgb;
        vec3 n1 = texture2D(uNormal, vUv + o1).rgb;
        vec3 n2 = texture2D(uNormal, vUv + o2).rgb;
        vec3 n3 = texture2D(uNormal, vUv + o3).rgb;
        float nDiff = max(
          max(length(n0 - n3), length(n1 - n2)),
          max(max(length(n0 - nC), length(n1 - nC)), max(length(n2 - nC), length(n3 - nC)))
        );
        float nearFade = 1.0 - smoothstep(14.0, 26.0, dC);
        float nEdge = smoothstep(0.32, 0.62, nDiff) * nearFade;

        float edge = clamp(max(dEdge, nEdge * 0.90), 0.0, 1.0);
        vec3 inkLinear = vec3(0.011, 0.012, 0.016);
        vec3 outRgb = mix(col.rgb, inkLinear, edge * 0.88);

        gl_FragColor = vec4(outRgb, 1.0);
        #include <encodings_fragment>
      }
    `,
    depthTest: false,
    depthWrite: false
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), inkMat);
  postScene.add(quad);

  function render(excludeFromEdgeMeshes = []) {
    const prevVis = [];
    for (let i = 0; i < excludeFromEdgeMeshes.length; i++) {
      const m = excludeFromEdgeMeshes[i];
      prevVis.push(m.visible);
      m.visible = false;
    }

    const prevBg = scene.background;
    scene.background = null;
    scene.overrideMaterial = normalMat;
    renderer.setRenderTarget(normalDepthRT);
    renderer.clear();
    renderer.render(scene, camera);
    scene.overrideMaterial = null;
    scene.background = prevBg;

    for (let i = 0; i < excludeFromEdgeMeshes.length; i++) {
      excludeFromEdgeMeshes[i].visible = prevVis[i];
    }

    renderer.setRenderTarget(colorRT);
    renderer.clear();
    renderer.render(scene, camera);

    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  }

  return { render };
};
