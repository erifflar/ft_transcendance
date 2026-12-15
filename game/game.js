class Character {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.left = false
        this.right = false
        this.facing = "right"
        this.isDashing = false
        this.dashTimer = 0
        this.dashType = null
        this.state = ""
        this.lastState = ""
        this.isAttacking = false
        this.attackTimer = 0
        this.hitConfirmed = false
        this.lastLeftPress = 0
        this.lastRightPress = 0
        this.chargingAttack = false
        this.attackPressTime = 0
        this.canCancel = false
        this.cancelTimer = 0
        this.isStunned = false
        this.stunTimer = 0
        this.isBlocking = false
        this.shields = 3
        this.isGuardBroken = false 
        this.currentFrame = 0
        this.frameTimer = 0
        this.name = "" 
    }
}

const canvas = document.getElementById("game")
let size_x = 32*2.5 / Math.floor(canvas.width/1280)
let size_y = 32*6.5 / Math.floor(canvas.height/720)
let ctx = canvas.getContext("2d")
ctx.imageSmoothingEnabled = false
const aspectRatio = 1280 / 720
let dt = 0
const p1 = new Character(canvas.width/3, 720-2*size_y)
const p2 = new Character(2*canvas.width/3, 720-2*size_y)
p1.name = "Zangief"
p2.name = "Terry"
let lastFrame = 0
const spdPerSec = 100

// Load data 
let frameData = null
let spriteData = null
let dashData = null
let sprite = null

async function loadGameData() {
    let frameResponse = await fetch("data/frame_data.json")
    frameData = await frameResponse.json()

    let spriteResponse = await fetch("data/sprite_manifest.json")
    spriteData = await spriteResponse.json()
}

function getMoveData(characterName, moveName) {
    if (moveName === "normalNeutral" || moveName === "normalDirectional") {
        return frameData.moveTemplate[moveName]
    }
    return frameData.characters[characterName][moveName]
}

function buildSpriteTable() {
    let table = {}
    for (let charName in spriteData) {
        table[charName] = {}
        let anims = spriteData[charName].animations
        for (let animName in anims) {
            let range = anims[animName]
            if (range) {
                table[charName][animName] = frameRange(charName, range[0], range[1])
            }
        }
    }
    return table
}

const backgroundImg = loadImage("data/Assets/background.png")

// Aspect Ratio
function resizeCanvas() {
    let wight = window.innerWidth * 0.9
    let heigth = wight / aspectRatio

    if (heigth > window.innerHeight * 0.9) {
        heigth = window.innerHeight * 0.9
        wight = heigth * aspectRatio
    }
    canvas.style.width = wight + "px"
    canvas.style.height = heigth + "px"
}

window.addEventListener("resize", resizeCanvas)
resizeCanvas()

// Input
document.addEventListener("keydown", function(event) {
    if (event.repeat) {
        return
    }
    // Player 1
    if (event.key === "a") {
        let now = performance.now()
        if ((now - p1.lastLeftPress) < 300 && p1.isDashing == false && p1.isAttacking == false && p1.isStunned == false && p1.lastLeftPress > p1.lastRightPress) {
            startDash(p1, "left", p2)
        }
        p1.lastLeftPress = now
        p1.left = true
    }

    if (event.key === "d") {
        let now = performance.now()
        if ((now - p1.lastRightPress) < 300 && p1.isDashing == false && p1.isAttacking == false && p1.isStunned == false && p1.lastLeftPress < p1.lastRightPress) {
            startDash(p1, "right", p2)
        }
        p1.lastRightPress = now
        p1.right = true
    }

    if (event.key === " " && p1.isAttacking === false && p1.chargingAttack === false) {
        p1.chargingAttack = true
        p1.attackPressTime = performance.now()
    }
    
    // Player 2
    if (event.key === "ArrowLeft") {
        let now = performance.now()
        if ((now - p2.lastLeftPress) < 300 && p2.isDashing == false && p2.isAttacking == false && p2.isStunned == false && p2.lastLeftPress > p2.lastRightPress) {
            startDash(p2, "left", p1)
        }
        p2.lastLeftPress = now
        p2.left = true
    }

    if (event.key === "ArrowRight") {
        let now = performance.now()
        if ((now - p2.lastRightPress) < 300 && p2.isDashing == false && p2.isAttacking == false && p2.isStunned == false && p2.lastLeftPress < p2.lastRightPress) {
            startDash(p2, "right", p1)
        }
        p2.lastRightPress = now
        p2.right = true
    }

    if (event.key === "Shift" && p2.isAttacking === false) {
        p2.isAttacking = true
        p2.attackTimer = 0
        p2.hitConfirmed = false
        p2.chargingAttack = true
        p2.attackPressTime = performance.now()
        if (p2.left == true || p2.right == true) {
            p2.state = "normalDirectional"
        } else {
            p2.state = "normalNeutral"
        }
    }

    if (event.key === "Shift" && p2.isAttacking === false && p2.chargingAttack === false) {
        p2.chargingAttack = true
        p2.attackPressTime = performance.now()
    }
})

document.addEventListener("keyup", function(event) {
    if (event.key === "a") {
        p1.left = false
    }

    if (event.key === "d") {
        p1.right = false
    }

    if (event.key === " ") {
    if (p1.isAttacking === true && p1.canCancel === true) {
        p1.state = "specialNeutral"
        p1.attackTimer = 0
        p1.hitConfirmed = false
        p1.canCancel = false
    } else if (p1.chargingAttack === true) {
        p1.chargingAttack = false
                    let holdDuration = performance.now() - p1.attackPressTime

                    if (holdDuration < 1000) {
                        if (p1.left || p1.right) {
                            p1.state = "normalDirectional"
                        } else {
                            p1.state = "normalNeutral"
                        }
                    } else {
                        if (p1.left || p1.right) {
                            p1.state = "specialDirectional"
                        } else {
                            p1.state = "specialNeutral"
                        }
                    }

                    p1.isAttacking = true
                    p1.attackTimer = 0
                    p1.hitConfirmed = false
    }
}

    if (event.key === "ArrowRight") {
        p2.right = false
    }

    if (event.key === "ArrowLeft") {
        p2.left = false
    }

    if (event.key === "Shift") {
        if (p2.isAttacking === true && p2.canCancel === true) {
            p2.state = "specialNeutral"
            p2.attackTimer = 0
            p2.hitConfirmed = false
            p2.canCancel = false
        } else if (p2.chargingAttack === true) {
            p2.chargingAttack = false
            let holdDuration = performance.now() - p2.attackPressTime

            if (holdDuration < 1000) {
                if (p2.left || p2.right) {
                    p2.state = "normalDirectional"
                } else {
                    p2.state = "normalNeutral"
                }
            } else {
                if (p2.left || p2.right) {
                    p2.state = "specialDirectional"
                } else {
                    p2.state = "specialNeutral"
                }
            }

            p2.isAttacking = true
            p2.attackTimer = 0
            p2.hitConfirmed = false
        }
    }
})

// Gestion des sprites
function frameRange(character, start, end) {
    let frames = []
    for (let i = start; i <= end; i++) {
        let num = i.toString().padStart(3, "0")
        frames.push(loadImage(`data/Assets/${character}/frame_${num}.png`))
    }
    return frames
}

function updateSpriteFrame(character, dt) {
    let framesTable = sprite[character.name]
    let frames = framesTable ? framesTable[character.state] : null

    if (character.state !== character.lastState) {
        character.currentFrame = 0
        character.frameTimer = 0
        character.lastState = character.state
    }

    if (!frames) {
        return
    }

    let isAttackState = (character.state === "normalNeutral" || character.state === "normalDirectional" ||
                          character.state === "specialNeutral" || character.state === "specialDirectional")

    if (isAttackState) {
        let move = getMoveData(character.name, character.state)
        let totalDuration = move.startup + move.active + move.recovery
        let progress = character.attackTimer / totalDuration
        let index = Math.floor(progress * frames.length)
        if (index >= frames.length) {
            index = frames.length - 1
        }
        character.currentFrame = index
    } else {
        character.frameTimer += dt * 60
        if (character.frameTimer >= 6) {
            character.frameTimer = 0
            character.currentFrame = (character.currentFrame + 1) % frames.length
        }
    }
}

function getCharacterScale(character) {
    let framesTable = sprite[character.name]
    let idleFrames = framesTable ? framesTable.idle : null
    let referenceImg = idleFrames ? idleFrames[0] : null
    if (referenceImg && referenceImg.complete && referenceImg.naturalHeight > 0) {
        return size_y / referenceImg.naturalHeight
    }
    return null
}

function drawCharacter(character) {
    let framesTable = sprite[character.name]
    let frames = framesTable ? framesTable[character.state] : null
    let img = frames ? frames[character.currentFrame] : null

    if (!img || !img.complete || img.naturalWidth === 0) {
        ctx.fillStyle = character.fallbackColor
        ctx.fillRect(character.x, character.y, size_x, size_y)
        return
    }

    let scale = getCharacterScale(character)
    if (!scale) {
        scale = size_y / img.naturalHeight
    }

    let drawWidth = img.naturalWidth * scale
    let drawHeight = img.naturalHeight * scale
    let drawX = character.x + (size_x - drawWidth) / 2
    let drawY = character.y + size_y - drawHeight

    ctx.save()
    if (character.facing === "left") {
        ctx.translate(drawX + drawWidth, drawY)
        ctx.scale(-1, 1)
        ctx.drawImage(img, 0, 0, drawWidth, drawHeight)
    } else {
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight)
    }
    ctx.restore()
}

// Gestion de coups
function getAttackPhase(character, move) {
    if (character.attackTimer < move.startup) {
        return "startup"
    } else if (character.attackTimer < move.startup + move.active) {
        return "active"
    } else if (character.attackTimer < move.startup + move.active + move.recovery) {
        return "recovery"
    } else {
        return "done"
    }
}

function updateAttack(character, opponent, dt) {
    if (character.isAttacking == false) {
        return
    }

    character.attackTimer += dt * 60
    let move = getMoveData(character.name, character.state)
    let phase = getAttackPhase(character, move)

    if (phase === "active" && character.hitConfirmed === false) {
        let hitbox = getHitboxPosition(character, move)
        let opponentBox = { x: opponent.x, y: opponent.y, width: size_x, height: size_y }

        if (checkCollision(hitbox, opponentBox)) {
            let isMoveSpecial = (character.state === "specialNeutral" || character.state === "specialDirectional")

            if (opponent.isBlocking) {
                if (isMoveSpecial) {
                    opponent.isGuardBroken = true
                } else {
                    opponent.shields -= 1
                    if (opponent.shields <= 0) {
                        opponent.isGuardBroken = true
                    }
                }
                opponent.isStunned = true
                opponent.stunTimer = move.blockstun
            } else {
                if (isMoveSpecial) {
                    // KO / mort
                } else {
                    opponent.isStunned = true
                    opponent.stunTimer = move.hitstun
                }
            }

            opponent.x += move.pushback * (character.facing === "right" ? 1 : -1)
            character.hitConfirmed = true

            if (!isMoveSpecial) {
                character.canCancel = true
                character.cancelTimer = 0
            }
        }
    }

    if (character.canCancel === true) {
        character.cancelTimer += dt * 60
        if (character.cancelTimer > 20) {
            character.canCancel = false
        }
    }

    if (phase === "done") {
        character.isAttacking = false
        character.state = "idle"
        character.attackTimer = 0
        character.canCancel = false
    }
}

function getHitboxPosition(character, move) {
    let hitboxX
    if (character.facing === "right") {
        hitboxX = character.x + move.hitbox.offsetX
    } else {
        hitboxX = character.x - move.hitbox.offsetX - move.hitbox.width
    }

    return {
        x: hitboxX,
        y: character.y + move.hitbox.offsetY,
        width: move.hitbox.width,
        height: move.hitbox.height
    }
}

function checkCollision(boxA, boxB) {
    return (
        boxA.x < boxB.x + boxB.width &&
        boxA.x + boxA.width > boxB.x &&
        boxA.y < boxB.y + boxB.height &&
        boxA.y + boxA.height > boxB.y
    )
}

function checkBlocking(character) {
    if (character.facing === "right" && character.left) {
        character.isBlocking = true
    } else if (character.facing === "left" && character.right) {
        character.isBlocking = true
    } else {
        character.isBlocking = false
    }
}

function updateStun(character, dt) {
    if (character.isStunned === false) {
        return
    }
    character.stunTimer -= dt * 60
    if (character.stunTimer <= 0) {
        character.isStunned = false
    }
}

// Check les deplacements
function checkMove(player, opponent) {
    if (player.isAttacking || player.isStunned) {
        return
    }

    const speedBackward = 240
    const speedForward = 260
    if (player.left && !player.right) {
        if (player.facing === "right") {
            player.x -= speedBackward * dt
        } else if (player.facing === "left") {
            player.x -= speedForward * dt
        }
    }
    if (player.right && !player.left) {
        if (player.facing === "left") {
            player.x += speedBackward * dt
        } else if (player.facing === "right") {
            player.x += speedForward * dt
        }
    }
    clampPosition(player, opponent)
}

function updateFacing() {
    if (p1.x < p2.x) {
        p1.facing = "right"
        p2.facing = "left"
    } else {
        p1.facing = "left"
        p2.facing = "right"
    }
}

function startDash(character, rawDirection, opponent) {
    let estForward
    if ((rawDirection === "right" && character.facing === "right") || (rawDirection === "left" && character.facing === "left")) {
        estForward = true
    } else {
        estForward = false
    }

    let type
    if (estForward) {
        type = "forward"
        character.state = "dashForward"
    } else {
        type = "backward"
        character.state = "dashBackward"
    }

    character.isDashing = true
    character.dashTimer = 0
    character.dashType = type

    if (rawDirection === "right") {
        character.dashSign = 1
    } else {
        character.dashSign = -1
    }
}

function updateDash(character, opponent, dt) {
    if (character.isDashing == false) {
        return
    }

    let data = dashData[character.dashType]
    let speedPerFrame = data.distance / data.recovery

    character.x += character.dashSign * speedPerFrame * dt * 60
    clampPosition(character, opponent)

    character.dashTimer += dt * 60
    if (character.dashTimer >= data.recovery) {
        character.isDashing = false
        character.dashTimer = 0
        character.state = "idle"
    }
}

function clampPosition(player, opponent) {
    if (player.x <= 0) {
        player.x = 0
    }
    if (player.x + size_x >= canvas.width) {
        player.x = canvas.width - size_x
    }
    if (player.facing === "left") {
        if (player.x <= opponent.x + size_x) {
            player.x = opponent.x + size_x
        }
    } else if (player.facing === "right") {
        if (player.x + size_x >= opponent.x) {
            player.x = opponent.x - size_x
        }
    }
}

function loadImage(path) {
    let img = new Image()
    img.src = path
    return img
}

// Refresh screen
function ScreenRefresh(timestamp) {
    if (!lastFrame) {
        lastFrame = timestamp
    }
    const deltaTime = (timestamp - lastFrame) / 1000
    dt = deltaTime 
    lastFrame = timestamp
    ctx.fillStyle = "white"
    if (backgroundImg.complete) {
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height)
    } else {
        ctx.fillStyle = "white"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    updateFacing()

    updateDash(p1, p2, dt)
    updateDash(p2, p1, dt)
    updateAttack(p1, p2, dt)
    updateAttack(p2, p1, dt)
    checkBlocking(p1)
    checkBlocking(p2)
    updateStun(p1, dt)
    updateStun(p2, dt)

    checkMove(p1, p2)
    checkMove(p2, p1)
    checkState(p1, p2)
    checkState(p2, p1)

    updateSpriteFrame(p1, dt)
    updateSpriteFrame(p2, dt)

    p1.fallbackColor = "black"
    p2.fallbackColor = "gray"
    drawCharacter(p1)
    drawCharacter(p2)

    // DEBUG CHARACTER DATA 
    // debugPrint(p1, "p1", 10, 20)
    // debugPrint(p2, "p2", canvas.width - 250, 20)

    // DEBUG HITBOX
    if (p1.isAttacking) {
        let move = getMoveData(p1.name, p1.state)
        let phase = getAttackPhase(p1, move)
        if (phase === "active") {
            let hitbox = getHitboxPosition(p1, move)
            ctx.fillStyle = "rgba(255, 0, 0, 0.5)"
            ctx.fillRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height)
    }
}

    requestAnimationFrame(ScreenRefresh)
}

// State machine
function checkState(character, opponent) {
    if (character.isAttacking || character.isDashing) {
        return
    }

    if (character.left === character.right) {
        character.state = "idle"
    } else if (character.facing === "right" && character.right) {
        character.state = "walkForward"
    } else if (character.facing === "right" && character.left) {
        character.state = "walkBackward"
    } else if (character.facing === "left" && character.right) {
        character.state = "walkBackward"
    } else if (character.facing === "left" && character.left) {
        character.state = "walkForward"
    }
}

// Debug Fonction
function debugPrint(character, label, startX, startY) {
    ctx.fillStyle = "red"
    ctx.font = "16px monospace"
    let y = startY
    for (let key in character) {
        let value = character[key]
        if (typeof value === "number") {
            value = value.toFixed(1)
        }
        ctx.fillText(`${label}.${key}: ${value}`, startX, y)
        y += 20
    }
}

// Main
async function main() {
    await loadGameData()
    sprite = buildSpriteTable()
    dashData = frameData.dashData
    requestAnimationFrame(ScreenRefresh)
}

main()
