export function initGame(canvas) {
    class FootMan {
        constructor(x, y) {
            this.x = x
            this.y = y
            this.left = false
            this.right = false
        }
    }

    let size_x = 32*3 / Math.floor(canvas.width/1280)
    let size_y = 32*6 / Math.floor(canvas.height/720)
    let ctx = canvas.getContext("2d")
    let dt = 0
    const player = new FootMan(canvas.width/3, 720-2*size_y)
    const p2 = new FootMan(2*canvas.width/3, 720-2*size_y)

    let lastFrame = 0
    const spdPerSec = 100

    document.addEventListener("keydown", function(event) {
        if (event.key === "ArrowRight") {
            player.right = true
        }

        if (event.key === "ArrowLeft") {
            player.left = true
        }
    })

    document.addEventListener("keyup", function(event) {
        if (event.key === "ArrowRight") {
            player.right = false
        }

        if (event.key === "ArrowLeft") {
            player.left = false
        }
    })

    function checkMove() {
        if (player.left && !player.right) {
            player.x -= 240 * dt
        }
        if (player.right && !player.left) {
            player.x += 260 * dt
        }
        if (player.x <= 0) {
            player.x = 0
        }
        if (player.x + size_x >= canvas.width) {
            player.x = canvas.width - size_x
        }
        if (player.x + size_x >= p2.x) {
            player.x = p2.x - size_x
        }
    }

    function ScreenRefresh(timestamp) {
        if (!lastFrame) {
            lastFrame = timestamp
        }

        const deltaTime = (timestamp - lastFrame) / 1000
        dt = deltaTime
        lastFrame = timestamp
        ctx.fillStyle = "black"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        checkMove()
        ctx.fillStyle = "white"
        ctx.fillRect(player.x, player.y, size_x, size_y)
        ctx.fillStyle = "gray"
        ctx.fillRect(p2.x, p2.y, size_x, size_y)

        requestAnimationFrame(ScreenRefresh)
    }

    function main() {
        ScreenRefresh(0)
    }

    main()
}
