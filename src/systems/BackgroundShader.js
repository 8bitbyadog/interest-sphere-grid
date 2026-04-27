import * as THREE from 'three'
import vertexShader from '../shaders/background.vert?raw'
import fragmentShader from '../shaders/background.frag?raw'

export class BackgroundShader {
    constructor(canvas) {
        this.canvas = canvas
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
        this.scene = new THREE.Scene()
        this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

        this.uniforms = {
            uTime: { value: 0 },
            uResolution: { value: new THREE.Vector2() },
            uColor1: { value: new THREE.Color('#0a0a1a') }, // Deep space
            uColor2: { value: new THREE.Color('#1a0a2e') }, // Soft purple
            uColor3: { value: new THREE.Color('#0a1a2e') }  // Soft blue
        }

        this.init()
    }

    init() {
        const geometry = new THREE.PlaneGeometry(2, 2)
        const material = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: this.uniforms
        })

        const mesh = new THREE.Mesh(geometry, material)
        this.scene.add(mesh)

        this.resize()
    }

    resize() {
        const width = window.innerWidth
        const height = window.innerHeight
        this.renderer.setSize(width, height)
        this.uniforms.uResolution.value.set(width, height)
    }

    update(time) {
        this.uniforms.uTime.value = time
        this.renderer.render(this.scene, this.camera)
    }
}
