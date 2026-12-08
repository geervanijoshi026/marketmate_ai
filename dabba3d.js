/* ==========================================================================
   3D MASALA DABBA MODULE (Three.js r128)
   Builds a single-canvas interactive brushed-steel Indian spice box using
   only simple Three.js primitives (cylinders, torus rims, sphere knob).
   Automatically falls back to a clean 7-spice swatch list if WebGL is off.
   ========================================================================== */

const MasalaDabba3D = (function () {
  // Single shared DOM stage & canvas so only one WebGL context ever exists
  let stageEl = null;
  let canvasEl = null;
  let fallbackEl = null;

  // Three.js core references
  let renderer = null;
  let scene = null;
  let camera = null;
  let dabbaRoot = null;
  let animFrameId = null;
  let raycaster = null;
  let pointerVec = null;

  // State
  let webglEnabled = false;
  let isPausedByTouch = false;
  let isTabHidden = false;
  let selectedSpiceId = 'cardamom';
  let currentLang = 'en';
  let onSpiceTapCallback = null;
  let lastFrameTime = 0;

  // Map of spiceId -> { group, hitMesh, highlightRing, baseY, targetLift }
  const spiceMeshes = {};
  const hitMeshes = [];

  // Pointer tracking to separate taps from brief touches
  let pointerDownPos = null;
  let resumeTimer = null;

  // Rotation speed: 1 full turn every 40 seconds
  const ROTATION_RAD_PER_SEC = (Math.PI * 2) / 40;

  /**
   * Detect whether WebGL is supported and enabled.
   * Respects ?nowebgl=1 URL parameter for testing the fallback state.
   */
  function checkWebGLSupport() {
    if (window.__FORCE_NO_WEBGL__ === true) {
      return false;
    }
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('nowebgl') === '1') {
        return false;
      }
    } catch (e) {
      // Ignore URL parsing errors
    }

    if (typeof window.THREE === 'undefined') {
      return false;
    }

    try {
      const testCanvas = document.createElement('canvas');
      const hasContext = !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
      return hasContext;
    } catch (e) {
      return false;
    }
  }

  /**
   * Create a subtle neutral studio environment map using PMREMGenerator
   * so brushed steel (metalness 0.85, roughness 0.35) reflects soft studio tones
   * without loading any external HDR or image files.
   */
  function createStudioEnvironment(glRenderer) {
    try {
      const pmrem = new THREE.PMREMGenerator(glRenderer);
      pmrem.compileEquirectangularShader();

      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0xe6e2da);

      // Soft warm studio ceiling panel
      const topPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(14, 14),
        new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
      );
      topPanel.position.set(-2, 6, 2);
      topPanel.rotation.x = Math.PI / 2;
      envScene.add(topPanel);

      // Gentle cool side reflector
      const sidePanel = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 8),
        new THREE.MeshBasicMaterial({ color: 0xdfe4e8, side: THREE.DoubleSide })
      );
      sidePanel.position.set(6, 2, 0);
      sidePanel.rotation.y = -Math.PI / 2;
      envScene.add(sidePanel);

      // Muted warm floor bounce
      const floorPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(14, 14),
        new THREE.MeshBasicMaterial({ color: 0xd0cac0, side: THREE.DoubleSide })
      );
      floorPanel.position.set(0, -4, 0);
      floorPanel.rotation.x = -Math.PI / 2;
      envScene.add(floorPanel);

      const envRT = pmrem.fromScene(envScene, 0.04);
      pmrem.dispose();
      return envRT.texture;
    } catch (e) {
      return null;
    }
  }

  /**
   * Build the 3D Masala Dabba geometry using simple primitives:
   * - Outer brushed-steel body cylinder & torus rim
   * - Resting brushed-steel lid with torus rim & sphere knob
   * - 7 inner steel containers with muted spice tops and thin gold highlight rings
   */
  function buildDabbaModel() {
    dabbaRoot = new THREE.Group();

    // Shared brushed steel material (metalness 0.85, roughness 0.35)
    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: 0xd2d6da,
      metalness: 0.85,
      roughness: 0.35
    });

    // Slightly darker recessed interior base
    const innerSteelMat = new THREE.MeshStandardMaterial({
      color: 0xaeb4ba,
      metalness: 0.85,
      roughness: 0.42
    });

    // Thin antique gold highlight material (#B7862B), no neon or bright glow
    const goldHighlightMat = new THREE.MeshStandardMaterial({
      color: 0xb7862b,
      metalness: 0.45,
      roughness: 0.4
    });

    // --- 1. Main Outer Steel Body ---
    const bowlGroup = new THREE.Group();

    const baseDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.66, 0.1, 48),
      brushedSteelMat
    );
    baseDisc.position.y = -0.32;
    bowlGroup.add(baseDisc);

    const interiorFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(1.64, 1.64, 0.04, 48),
      innerSteelMat
    );
    interiorFloor.position.y = -0.25;
    bowlGroup.add(interiorFloor);

    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(1.73, 1.7, 0.72, 48, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0xd2d6da,
        metalness: 0.85,
        roughness: 0.35,
        side: THREE.DoubleSide
      })
    );
    outerWall.position.y = 0.04;
    bowlGroup.add(outerWall);

    const outerRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.05, 16, 64),
      brushedSteelMat
    );
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.y = 0.4;
    bowlGroup.add(outerRim);

    dabbaRoot.add(bowlGroup);

    // --- 2. Seven Inner Steel Containers (1 center + 6 outer ring) ---
    const containerPositions = [{ x: 0, z: 0 }];
    const ringRadius = 1.03;
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 - Math.PI / 6;
      containerPositions.push({
        x: Math.cos(angle) * ringRadius,
        z: Math.sin(angle) * ringRadius
      });
    }

    SPICES_DATA.forEach((spice, index) => {
      const pos = containerPositions[index];
      const cupGroup = new THREE.Group();
      const baseY = -0.02;
      cupGroup.position.set(pos.x, baseY, pos.z);

      // Steel container cylinder
      const cupBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.43, 0.54, 32),
        brushedSteelMat
      );
      cupBody.userData = { spiceId: spice.id };
      cupGroup.add(cupBody);

      // Steel container rim
      const cupRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.455, 0.024, 12, 36),
        brushedSteelMat
      );
      cupRim.rotation.x = Math.PI / 2;
      cupRim.position.y = 0.27;
      cupGroup.add(cupRim);

      // Small coloured spice-filled top (muted matte finish)
      const spiceFillMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(spice.color),
        roughness: 0.88,
        metalness: 0.04
      });
      const spiceFill = new THREE.Mesh(
        new THREE.CylinderGeometry(0.415, 0.415, 0.06, 32),
        spiceFillMat
      );
      spiceFill.position.y = 0.255;
      spiceFill.userData = { spiceId: spice.id };
      cupGroup.add(spiceFill);

      // Thin gold outline ring (#B7862B), visible only when highlighted
      const highlightRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.49, 0.025, 12, 40),
        goldHighlightMat
      );
      highlightRing.rotation.x = Math.PI / 2;
      highlightRing.position.y = 0.285;
      highlightRing.visible = spice.id === selectedSpiceId;
      cupGroup.add(highlightRing);

      dabbaRoot.add(cupGroup);

      spiceMeshes[spice.id] = {
        group: cupGroup,
        highlightRing: highlightRing,
        baseY: baseY,
        currentLift: spice.id === selectedSpiceId ? 0.14 : 0
      };

      // Register both steel body and spice top for tap detection
      hitMeshes.push(cupBody, spiceFill);
    });

    // --- 3. Brushed-Steel Lid (same metal, resting cleanly beside the box) ---
    const lidGroup = new THREE.Group();

    const lidPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.74, 1.74, 0.08, 48),
      brushedSteelMat
    );
    lidGroup.add(lidPlate);

    const lidRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.73, 0.048, 14, 60),
      brushedSteelMat
    );
    lidRim.rotation.x = Math.PI / 2;
    lidRim.position.y = -0.02;
    lidGroup.add(lidRim);

    // Lid knob (simple sphere)
    const lidKnob = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 24, 18),
      brushedSteelMat
    );
    lidKnob.position.y = 0.16;
    lidGroup.add(lidKnob);

    // Position the lid resting upright/angled behind-right of the open box
    lidGroup.position.set(1.55, 0.62, -1.25);
    lidGroup.rotation.set(0.92, -0.35, -0.52);
    dabbaRoot.add(lidGroup);

    // Slight initial angle so all 7 spices and steel lid are nicely framed
    dabbaRoot.position.set(-0.25, -0.08, 0);
    dabbaRoot.rotation.y = 0.35;
    scene.add(dabbaRoot);
  }

  /**
   * Initialize the single DOM stage element (with both canvas and fallback container).
   */
  function ensureStageElements() {
    if (stageEl) return;

    stageEl = document.createElement('div');
    stageEl.className = 'dabba-stage';

    canvasEl = document.createElement('canvas');
    canvasEl.id = 'dabba-canvas';
    canvasEl.className = 'dabba-canvas';
    canvasEl.setAttribute('aria-label', 'Interactive 3D Masala Dabba');

    fallbackEl = document.createElement('div');
    fallbackEl.id = 'dabba-fallback';
    fallbackEl.className = 'dabba-fallback hidden';

    stageEl.appendChild(canvasEl);
    stageEl.appendChild(fallbackEl);
  }

  /**
   * Initialize Three.js WebGL renderer, camera, and lights.
   */
  function initThree() {
    webglEnabled = checkWebGLSupport();
    ensureStageElements();

    if (!webglEnabled) {
      stageEl.classList.add('is-fallback');
      canvasEl.classList.add('hidden');
      fallbackEl.classList.remove('hidden');
      renderFallbackList();
      return;
    }

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;

      scene = new THREE.Scene();

      // Studio reflection environment for brushed steel
      const envTex = createStudioEnvironment(renderer);
      if (envTex) {
        scene.environment = envTex;
      }

      // Camera angled down from above so all 7 spices are clear and tappable
      camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
      camera.position.set(0, 4.7, 4.35);
      camera.lookAt(0.1, 0.05, -0.15);

      // Lighting: one soft key light from upper left + gentle fill light
      const keyLight = new THREE.DirectionalLight(0xfffcf5, 1.15);
      keyLight.position.set(-4.5, 6.5, 3.5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xeef3f7, 0.6);
      fillLight.position.set(4.5, 2.5, 4.0);
      scene.add(fillLight);

      const hemiLight = new THREE.HemisphereLight(0xfaf7f2, 0xcac3b7, 0.55);
      scene.add(hemiLight);

      raycaster = new THREE.Raycaster();
      pointerVec = new THREE.Vector2();

      buildDabbaModel();
      bindEvents();
      startLoop();
    } catch (err) {
      // Graceful fallback if WebGL context creation fails at runtime
      webglEnabled = false;
      stageEl.classList.add('is-fallback');
      canvasEl.classList.add('hidden');
      fallbackEl.classList.remove('hidden');
      renderFallbackList();
    }
  }

  /**
   * Bind pointer tap, touch-pause, resize, and tab visibility listeners.
   */
  function bindEvents() {
    canvasEl.addEventListener('pointerdown', (e) => {
      isPausedByTouch = true;
      if (resumeTimer) clearTimeout(resumeTimer);
      pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    canvasEl.addEventListener('pointerup', (e) => {
      if (pointerDownPos) {
        const dx = e.clientX - pointerDownPos.x;
        const dy = e.clientY - pointerDownPos.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 14) {
          handleCanvasTap(e.clientX, e.clientY);
        }
      }
      pointerDownPos = null;

      // Resume gentle rotation shortly after touch ends
      resumeTimer = setTimeout(() => {
        isPausedByTouch = false;
      }, 1500);
    });

    canvasEl.addEventListener('pointercancel', () => {
      isPausedByTouch = false;
      pointerDownPos = null;
    });

    document.addEventListener('visibilitychange', () => {
      isTabHidden = document.visibilityState === 'hidden';
      if (!isTabHidden) {
        lastFrameTime = performance.now();
      }
    });

    window.addEventListener('resize', resize);
  }

  /**
   * Raycast tap coordinates against the 7 spice containers.
   */
  function handleCanvasTap(clientX, clientY) {
    if (!renderer || !camera || !raycaster) return;
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    pointerVec.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerVec.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointerVec, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (hits.length > 0) {
      const spiceId = hits[0].object.userData.spiceId;
      if (spiceId) {
        setHighlightedSpice(spiceId);
        if (typeof onSpiceTapCallback === 'function') {
          onSpiceTapCallback(spiceId);
        }
      }
    }
  }

  /**
   * Animation loop: very slow rotation (1 turn / 40s), paused on touch or hidden tab.
   */
  function startLoop() {
    lastFrameTime = performance.now();

    function tick(now) {
      animFrameId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
      lastFrameTime = now;

      if (isTabHidden) return;

      // Rotate very slowly unless paused by touch
      if (dabbaRoot && !isPausedByTouch) {
        dabbaRoot.rotation.y += ROTATION_RAD_PER_SEC * dt;
      }

      // Smoothly animate container lift for the highlighted spice
      Object.keys(spiceMeshes).forEach((id) => {
        const item = spiceMeshes[id];
        const targetLift = id === selectedSpiceId ? 0.14 : 0;
        item.currentLift += (targetLift - item.currentLift) * Math.min(1, dt * 10);
        item.group.position.y = item.baseY + item.currentLift;
      });

      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    }

    animFrameId = requestAnimationFrame(tick);
  }

  /**
   * Resize the single WebGL canvas to match its current parent slot.
   */
  function resize() {
    if (!webglEnabled || !renderer || !camera || !stageEl) return;
    const width = stageEl.clientWidth;
    const height = stageEl.clientHeight;
    if (width <= 0 || height <= 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  /**
   * Render the WebGL-off fallback list of 7 spices with muted colour swatches.
   */
  function renderFallbackList() {
    if (!fallbackEl) return;

    const dict = I18N_DICTIONARY[currentLang] || I18N_DICTIONARY.en;
    const heading = dict.home.fallbackTitle;

    let html = `<div class="fallback-header">${heading}</div><div class="fallback-grid">`;
    SPICES_DATA.forEach((spice) => {
      const isSelected = spice.id === selectedSpiceId;
      const name = spice.names[currentLang] || spice.names.en;
      html += `
        <button type="button" class="fallback-spice-item ${isSelected ? 'is-selected' : ''}" data-spice-id="${spice.id}">
          <span class="spice-swatch" style="background-color: ${spice.color};"></span>
          <span class="spice-label">${name}</span>
        </button>
      `;
    });
    html += '</div>';
    fallbackEl.innerHTML = html;

    fallbackEl.querySelectorAll('.fallback-spice-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spiceId = btn.getAttribute('data-spice-id');
        setHighlightedSpice(spiceId);
        if (typeof onSpiceTapCallback === 'function') {
          onSpiceTapCallback(spiceId);
        }
      });
    });
  }

  /**
   * Highlight a spice container (thin gold ring + slight lift) or fallback item.
   */
  function setHighlightedSpice(spiceId) {
    selectedSpiceId = spiceId;

    if (webglEnabled) {
      Object.keys(spiceMeshes).forEach((id) => {
        spiceMeshes[id].highlightRing.visible = id === spiceId;
      });
    } else {
      renderFallbackList();
    }
  }

  /**
   * Move the single dabba stage into a host container ('home' or 'shop').
   */
  function mountTo(containerEl, mode) {
    if (!containerEl) return;
    ensureStageElements();

    stageEl.classList.remove('mode-home', 'mode-shop');
    stageEl.classList.add(mode === 'shop' ? 'mode-shop' : 'mode-home');

    if (stageEl.parentElement !== containerEl) {
      containerEl.innerHTML = '';
      containerEl.appendChild(stageEl);
    }

    if (webglEnabled) {
      // Allow layout to settle before resizing canvas
      requestAnimationFrame(() => resize());
    } else {
      renderFallbackList();
    }
  }

  function setLanguage(lang) {
    currentLang = lang;
    if (!webglEnabled) {
      renderFallbackList();
    }
  }

  function init(options) {
    if (options && typeof options.onSpiceTap === 'function') {
      onSpiceTapCallback = options.onSpiceTap;
    }
    if (options && options.initialSpiceId) {
      selectedSpiceId = options.initialSpiceId;
    }
    if (options && options.lang) {
      currentLang = options.lang;
    }
    initThree();
  }

  function isUsingWebGL() {
    return webglEnabled;
  }

  return {
    init,
    mountTo,
    setHighlightedSpice,
    setLanguage,
    resize,
    isUsingWebGL
  };
})();
