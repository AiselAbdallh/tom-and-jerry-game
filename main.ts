scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath3, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardSpike, function (sprite, location) {
    info.changeLifeBy(-1)
    mySprite.setPosition(111, 9)
})
scene.onOverlapTile(SpriteKind.Player, sprites.jewels.jewel5, function (sprite, location) {
    info.changeScoreBy(1)
    music.play(music.stringPlayable("C5 B A G - - - - ", 120), music.PlaybackMode.InBackground)
    mySprite.setPosition(82, 14)
})
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level0`)
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . e e e e . . . e e e e . . . . 
    . e 3 3 e . . . e 3 3 e . . . . 
    . e 3 3 e f e f e 3 3 e . . . . 
    . e 3 3 e e 3 e e 3 3 e . . . . 
    . e e e e 4 e 4 e e e e . . . . 
    . . . e e 4 4 4 e e . . . . . . 
    . . e . e 4 4 4 e . e . . . . . 
    . . e . e 4 4 4 e . e . . . . . 
    . . . . e e e e e . . . . . . . 
    . . . . e e . e e . . . . . . . 
    . . . . e e . e e . . . . . . . 
    . . . . e e . e e . . . . . . . 
    . . . . e e . e e . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 100)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.setScore(0)
