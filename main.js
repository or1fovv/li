const sendBtn = document.getElementById('sendBtn');
    const textInput = document.getElementById('textInput');

    sendBtn.addEventListener('click', () => {
      alert("You typed: " + textInput.value);
    });

    // Counter
    let count = 0;
    const countDisplay = document.getElementById('count');
    document.getElementById('increase').addEventListener('click', () => {
      count++;
      countDisplay.textContent = count;
    });
    document.getElementById('decrease').addEventListener('click', () => {
      count--;
      countDisplay.textContent = count;
    });

    // Color selector
    const colorBox = document.getElementById('colorBox');
    const colors = ["red", "green", "blue", "yellow", "purple"];
    let colorIndex = 0;

    colorBox.addEventListener('click', () => {
      colorBox.style.background = colors[colorIndex];
      colorIndex = (colorIndex + 1) % colors.length;
    });