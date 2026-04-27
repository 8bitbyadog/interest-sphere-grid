import { parseUserData } from '../utils/dataParser'

export class UIManager {
    constructor(categories, onCategorySelect) {
        this.categories = categories
        this.onCategorySelect = onCategorySelect
        this.scroller = document.getElementById('category-scroller')
        this.infoPanel = document.getElementById('info-panel')

        // Data loading callback
        this.onDataLoaded = null

        this.init()
    }

    init() {
        this.renderCategories()
    }

    // [NEW] Added to allow external data loading callback
    setupDataHandler(callback) {
        this.onDataLoaded = callback

        const fileInput = document.getElementById('file-upload')
        const loadBtn = document.getElementById('load-data-btn')

        if (loadBtn && fileInput) {
            loadBtn.onclick = () => fileInput.click()

            fileInput.onchange = (e) => {
                const file = e.target.files[0]
                if (!file) return

                const reader = new FileReader()
                reader.onload = (event) => {
                    try {
                        const rawData = JSON.parse(event.target.result)
                        const parsedData = parseUserData(rawData)

                        // Update internal state
                        this.categories = parsedData

                        // Re-render UI
                        this.renderCategories()

                        // Notify app
                        if (this.onDataLoaded) this.onDataLoaded(parsedData)

                    } catch (err) {
                        console.error('Error parsing JSON:', err)
                        alert('Error loading file. Please check the JSON format.')
                    }
                }
                reader.readAsText(file)
            }
        }
    }

    renderCategories() {
        this.scroller.innerHTML = ''

        Object.entries(this.categories).forEach(([name, data]) => {
            const btn = document.createElement('div')
            btn.className = 'category-node'
            btn.innerText = name
            btn.style.borderColor = data.color || '#fff'

            btn.onclick = () => {
                this.setActiveCategory(btn)
                this.onCategorySelect(name)
            }

            this.scroller.appendChild(btn)
        })
    }

    setActiveCategory(activeBtn) {
        const buttons = this.scroller.querySelectorAll('.category-node')
        buttons.forEach(btn => btn.classList.remove('active'))
        activeBtn.classList.add('active')
    }

    showInfo(category, nodeData) {
        this.infoPanel.classList.remove('hidden')
        document.getElementById('node-title').innerText = nodeData.title || category
        document.getElementById('panel-category').innerText = category.toUpperCase()

        const count = nodeData.size || (nodeData.videos ? nodeData.videos.length : 0)
        document.getElementById('node-count').innerText = count.toString().padStart(2, '0')

        // Populate video list
        const videoList = document.getElementById('video-list')
        videoList.innerHTML = ''

        const videos = nodeData.videos || [nodeData]
        videos.forEach(v => {
            const card = document.createElement('div')
            card.className = 'video-card'
            card.innerHTML = `
                <div class="video-info">
                    <div class="vid-title">${v.title}</div>
                    ${v.url ? `<a href="${v.url}" target="_blank" class="vid-link">WATCH</a>` : ''}
                </div>
            `
            videoList.appendChild(card)
        })
    }

    hideInfo() {
        this.infoPanel.classList.add('hidden')
    }
}
