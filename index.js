



/* dice */
function rollDice() {
      let numofDice = document.getElementById("numofDice").value

      const diceResult = document.getElementById("diceResult")
      const diceImages = document.getElementById("diceImages")
      const values = [];
      const images = []

      for (let i = 0; i < numofDice; i++) {
            let roll = Math.floor(Math.random() * 6) + 1
            values.push(roll)

            images.push(`<img src = "dice_image/${roll}.svg" alt = "Dice : ${values}">`)
      }
      diceResult.innerHTML = `dice : ${values}`

      diceImages.innerHTML = images.join('')
}