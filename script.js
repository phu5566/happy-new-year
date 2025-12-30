function startSurprise() {
    console.log("Button clicked!"); // ກວດເຊັກໃນ Console ວ່າຟັງຊັນເຮັດວຽກບໍ່

    const firstPage = document.getElementById('first-page');
    const secondPage = document.getElementById('second-page');

    if (firstPage && secondPage) {
        firstPage.classList.add('hidden');
        secondPage.classList.remove('hidden');

        // ສ້າງເອັບເຟັກເຈ້ຍສີ
        for (let i = 0; i < 100; i++) {
            createConfetti();
        }
    } else {
        console.error("ຫາ ID ບໍ່ເຫັນ!");
    }
}

function goBack() {
    document.getElementById('second-page').classList.add('hidden');
    document.getElementById('first-page').classList.remove('hidden');
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
    confetti.style.position = 'fixed';
    confetti.style.top = '-10px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);

    const animation = confetti.animate([
        { transform: 'translateY(0) rotate(0)', opacity: 1 },
        { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 3000 + 2000,
        easing: 'linear'
    });

    animation.onfinish = () => confetti.remove();
}

function startSurprise() {
    // 1. ຫຼິ້ນເພງ
    const music = document.getElementById('bgMusic');
    music.play().catch(error => {
        console.log("ການຫຼິ້ນເພງມີບັນຫາ:", error);
    });

    // 2. ປ່ຽນໜ້າ (ໂຄດເກົ່າຂອງທ່ານ)
    document.getElementById('first-page').classList.add('hidden');
    document.getElementById('second-page').classList.remove('hidden');

    // 3. ເອັບເຟັກໂປຍເຈ້ຍສີ
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
}
