// EngineeringDetailSystem.js
import * as THREE from 'three';

export class EngineeringDetailSystem {
    // Reusable geometry instances to minimize draw calls
    static initInstances() {
        this.boltGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.5, 8);
        this.panelGeo = new THREE.BoxGeometry(2, 2, 0.2);
        this.matDetail = new THREE.MeshPhysicalMaterial({ color: 0x555555, metalness: 0.8, roughness: 0.3 });
    }

    // Add structural details to a target mesh
    static addStructuralDetails(mesh, scene) {
        if (!this.boltGeo) this.initInstances();

        // Add bolts along edges
        const box = new THREE.Box3().setFromObject(mesh);
        const size = new THREE.Vector3();
        box.getSize(size);

        for (let i = 0; i < 4; i++) {
            const bolt = new THREE.Mesh(this.boltGeo, this.matDetail);
            // Simple placement on corners for demonstration
            bolt.position.set(
                (i % 2 === 0 ? 1 : -1) * (size.x / 2),
                (i < 2 ? 1 : -1) * (size.y / 2),
                size.z / 2
            );
            mesh.add(bolt);
        }
    }
}
