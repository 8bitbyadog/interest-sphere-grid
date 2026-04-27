import * as THREE from 'three'

export class MatrixField {
    constructor(scene, count = 2000) {
        this.scene = scene
        this.count = count
        this.mesh = null
        this.init()
    }

    init() {
        const geometry = new THREE.SphereGeometry(0.3, 8, 8)
        const material = new THREE.MeshBasicMaterial({
            color: 0x00f2ff,
            transparent: true,
            opacity: 0.15
        })

        this.mesh = new THREE.InstancedMesh(geometry, material, this.count)

        const matrix = new THREE.Matrix4()
        const color = new THREE.Color()

        for (let i = 0; i < this.count; i++) {
            // Randomly distributed in a large volume
            const x = (Math.random() - 0.5) * 1000
            const y = (Math.random() - 0.5) * 600
            const z = (Math.random() - 0.5) * 1000

            matrix.setPosition(x, y, z)
            this.mesh.setMatrixAt(i, matrix)

            // Varied brightness
            const brightness = 0.5 + Math.random() * 0.5
            color.setHSL(0.5, 1, brightness)
            this.mesh.setColorAt(i, color)
        }

        this.scene.add(this.mesh)
    }

    update(time) {
        // Slow vertical drift
        this.mesh.position.y = Math.sin(time * 0.1) * 20
    }
}
