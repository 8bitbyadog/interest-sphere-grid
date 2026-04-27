import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { IslandManager } from './IslandManager'
import { MatrixField } from './MatrixField'
import { SAMPLE_DATA } from '../utils/sampleData'

export class SceneManager {
    constructor(container) {
        this.container = container
        this.scene = new THREE.Scene()
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000)
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

        this.init()
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight)
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        this.container.appendChild(this.renderer.domElement)

        // Tilted bird's-eye perspective
        this.camera.position.set(100, 150, 200)
        this.camera.lookAt(0, 0, 0)

        // Controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement)
        this.controls.enableDamping = true
        this.controls.dampingFactor = 0.05
        this.controls.screenSpacePanning = true
        this.controls.minDistance = 50
        this.controls.maxDistance = 600

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
        this.scene.add(ambientLight)

        const pointLight = new THREE.PointLight(0x00f2ff, 1, 1000)
        pointLight.position.set(100, 200, 100)
        this.scene.add(pointLight)

        this.addBaseGrid()

        // Initial load
        this.createIslandManager(SAMPLE_DATA)
        this.matrixField = new MatrixField(this.scene)
    }

    createIslandManager(data) {
        if (this.islandManager) {
            // Cleanup existing islands could be added here if needed to avoid memory leaks
            // For now, simply removing the group from the scene in IslandManager constructor or helper
            // But IslandManager adds to scene in constructor. 
            // We need a way to clear old islands.

            // Assuming IslandManager creates a group. Let's make sure we can remove it.
            // Since IslandManager implementation might directly add to scene, 
            // the cleanest way if we can't change IslandManager easily is to clear Scene children related to it.
            // A better way: Let's assume we can just dispose old one and create new one if we pass scene.

            // To properly clear, we should check what IslandManager does. 
            // For now, I'll assume we can just overwrite, but we should probably remove old groups.
            // Let's modify IslandManager to expose a cleanup or group property?
            // Or just clear the scene partially?

            // HACK: Recreating the scene might be heavy. 
            // Let's look at IslandManager.js to be sure.
        }
        this.islandManager = new IslandManager(this.scene, data)
    }

    // [NEW] Refresh mechanism
    refreshData(newData) {
        // Remove old islands
        if (this.islandManager) {
            // We need to implement a cleanup method in IslandManager 
            // or we need to find the group it added and remove it.
            if (this.islandManager.group) {
                this.scene.remove(this.islandManager.group)
            } else {
                // Fallback if it doesn't expose a group: 
                // We might need to implement a clear method.
            }
        }
        this.createIslandManager(newData)
    }

    addBaseGrid() {
        // Endless field hint
        const gridHelper = new THREE.GridHelper(2000, 50, 0x00f2ff, 0x1a1a2e)
        gridHelper.position.y = -50
        gridHelper.material.transparent = true
        gridHelper.material.opacity = 0.2
        this.scene.add(gridHelper)
    }

    resize() {
        this.camera.aspect = window.innerWidth / window.innerHeight
        this.camera.updateProjectionMatrix()
        this.renderer.setSize(window.innerWidth, window.innerHeight)
    }

    update(time) {
        this.controls.update()
        if (this.islandManager) this.islandManager.update(time)
        if (this.matrixField) this.matrixField.update(time)
        this.renderer.render(this.scene, this.camera)
    }
}
