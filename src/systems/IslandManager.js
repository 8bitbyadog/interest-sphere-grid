import * as THREE from 'three'
import { Island } from '../components/Island'

export class IslandManager {
    constructor(scene, categories) {
        this.scene = scene
        this.categories = categories
        this.islands = []
        this.group = new THREE.Group() // Container for all island-related objects

        this.init()
    }

    init() {
        this.scene.add(this.group) // Add the group to the scene once

        const categoryEntries = Object.entries(this.categories)
        const total = categoryEntries.length

        categoryEntries.forEach(([name, data], i) => {
            // Distribute islands on a large plane/grid
            const angle = (i / total) * Math.PI * 2
            const radius = 150
            const x = Math.cos(angle) * radius
            const z = Math.sin(angle) * radius
            const y = (Math.random() - 0.5) * 50 // Tilted landscape feel

            const island = new Island(name, data, new THREE.Vector3(x, y, z))
            this.group.add(island.group) // Add to our manager group instead of scene directly
            this.islands.push(island)
        })

        this.connectIslands()
    }

    connectIslands() {
        // Connect islands in a sequence or grid (FFX style)
        for (let i = 0; i < this.islands.length; i++) {
            const start = this.islands[i].position
            const end = this.islands[(i + 1) % this.islands.length].position

            const points = [start, end]
            const geometry = new THREE.BufferGeometry().setFromPoints(points)
            const material = new THREE.LineDashedMaterial({
                color: 0xffffff,
                dashSize: 3,
                gapSize: 2,
                transparent: true,
                opacity: 0.1
            })
            const line = new THREE.Line(geometry, material)
            line.computeLineDistances()
            this.group.add(line) // Add to group
        }
    }

    update(time) {
        this.islands.forEach(island => island.update(time))
    }
}
