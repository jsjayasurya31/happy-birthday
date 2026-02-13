document.addEventListener('DOMContentLoaded', function() {
    const birthdayPopup = document.getElementById('birthdayPopup');
    const playSongbtn = document.getElementById('playSongBtn');
    const myBirthdaySong = document.getElementById('mybirthdaySong');
    const centerText = document.getElementById('centerText'); // New line
    
    birthdayPopup.style.display = 'block';

    playSongbtn.addEventListener('click', function() {
        myBirthdaySong.load();
        myBirthdaySong.play()
        .then(() => {
            // 1. Popup-ai hide panrom
            birthdayPopup.style.opacity = '0';
            setTimeout(() => {
                birthdayPopup.style.display = 'none';
                // 2. Center-la periya text-ah show panrom
                centerText.style.display = 'block';
            }, 500);

            // 3. Emoji loop start panrom
            createCelebration(); 
            setInterval(createCelebration, 2000); 
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Click ok to play!');
        });

        myBirthdaySong.loop = true;
    });
});

// Celebration function (as before)
function createCelebration() {
    const elements = ['🎉', '🎂', '✨', '💖', '🎈'];
    for (let i = 0; i < 20; i++) {
        const div = document.createElement('div');
        div.innerText = elements[Math.floor(Math.random() * elements.length)];
        div.style.position = 'fixed';
        div.style.left = Math.random() * 100 + 'vw';
        div.style.top = '-60px';
        div.style.fontSize = (Math.random() * 20 + 20) + 'px';
        div.style.zIndex = '999';
        div.style.transition = 'transform 4s linear, opacity 4s';
        document.body.appendChild(div);

        setTimeout(() => {
            div.style.transform = `translateY(115vh) rotate(${Math.random() * 720}deg)`;
            div.style.opacity = '0';
        }, 100);

        setTimeout(() => { div.remove(); }, 4000);
    }
}