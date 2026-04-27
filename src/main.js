import { BackgroundShader } from './systems/BackgroundShader'
import { SceneManager } from './systems/SceneManager'
import { UIManager } from './systems/UIManager'
import { SAMPLE_DATA } from './utils/sampleData'

class App {
    constructor() {
        this.background = new BackgroundShader(document.getElementById('bg-canvas'))
        this.sceneManager = new SceneManager(document.getElementById('scene-container'))

        // Pass initial data and selection handler
        this.uiManager = new UIManager(SAMPLE_DATA, (category) => this.handleCategorySelect(category))

        this.init()
    }

    init() {
        this.animate()

        // Handle File Uploads
        this.uiManager.setupDataHandler((newData) => {
            console.log('New data loaded:', newData)
            this.sceneManager.refreshData(newData)
        })

        window.addEventListener('resize', () => {
            if (this.background) this.background.resize()
            if (this.sceneManager) this.sceneManager.resize()
        })
    }

    handleCategorySelect(categoryName) {
        // Safety check if island exists (e.g. after reload)
        if (!this.sceneManager.islandManager) return

        const island = this.sceneManager.islandManager.islands.find(is => is.name === categoryName)
        if (island) {
            // Zoom camera to island
            this.sceneManager.controls.target.copy(island.position)
            this.sceneManager.camera.position.set(
                island.position.x + 50,
                island.position.y + 50,
                island.position.z + 100
            )

            this.uiManager.showInfo(categoryName, island.data)
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate())

        const time = performance.now() * 0.001
        this.background.update(time)
        this.sceneManager.update(time)
    }
}

new App()
