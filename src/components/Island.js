import * as THREE from 'three'
import { VideoNode } from './VideoNode'

export class Island {
    constructor(name, data, position) {
        this.name = name
        this.data = data
        this.position = position
        this.group = new THREE.Group()
        this.group.position.copy(position)

        this.nodes = []
        this.init()
    }

    init() {
        // Create central hub
        const hubGeom = new THREE.SphereGeometry(6, 32, 32)
        const hubMat = new THREE.MeshStandardMaterial({
            color: this.data.color,
            emissive: this.data.color,
            emissiveIntensity: 1,
            transparent: true,
            opacity: 0.9
        })
        this.hub = new THREE.Mesh(hubGeom, hubMat)
        this.group.add(this.hub)

        // Cluster videos around hub
        this.data.videos.forEach((video, i) => {
            const node = new VideoNode(video, this.data.color)

            // Spiral / Cluster distribution
            const phi = Math.acos(-1 + (2 * i) / this.data.videos.length)
            const theta = Math.sqrt(this.data.videos.length * Math.PI) * phi

            const radius = 15 + Math.random() * 10
            node.mesh.position.set(
                radius * Math.sin(phi) * Math.cos(theta),
                radius * Math.sin(phi) * Math.sin(theta),
                radius * Math.cos(phi)
            )

            this.group.add(node.mesh)
            this.nodes.push(node)

            // Add connection to hub
            this.addConnection(node.mesh.position, new THREE.Vector3(0, 0, 0))
        })
    }

    addConnection(p1, p2) {
        const points = [p1, p2]
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        const material = new THREE.LineBasicMaterial({
            color: this.data.color,
            transparent: true,
            opacity: 0.2
        })
        const line = new THREE.Line(geometry, material)
        this.group.add(line)
    }

    update(time) {
        this.hub.rotation.y += 0.005
        this.nodes.forEach(node => node.update(time))
    }
}
