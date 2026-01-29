const container = document.querySelector('.container');
const forSee = document.querySelector('.forSee');
const loadingBox = document.querySelector('.loadingBox');
const loadingImg = document.querySelector('.loadingImg');
const aside = document.querySelectorAll('aside');
const items = document.querySelectorAll('.items');
const rotateSlot = document.querySelector('.rotateSlot');
const myMoney = document.querySelector('#myMoney');

let moneyTest = Math.round(Math.random() * 50) * 25;
myMoney.textContent = moneyTest + ' ' + '$';

if(moneyTest >= 29) {
    forSee.onmousedown = function () {
        setTimeout(() => {
            loadingBox.style.clipPath = 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)';
            container.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)';
            container.style.opacity = '1';
        }, 1500);
        forSee.style.transform = 'scale(4) translateY(-500%) translateZ(2000px)';
        loadingImg.style.top = '125%';
    };
    const openClosed = document.querySelector('.openClosed');

    const go = function () {
        aside[0].style.left = '1000%';
        aside[1].style.top = '1000vh';
        aside[2].style.right = '1000%';
        rotateSlot.style.bottom = '1000%';
    }
    go();

    const comon = function () {
        aside[0].style.left = '0%';
        aside[1].style.top = '0vh';
        aside[2].style.right = '0%';
        rotateSlot.style.bottom = '0%';
    }

    let count = 0;
    openClosed.onmousedown = () => {
        count++;
        if (count == 1) {
            openClosed.style.left = '-42%';
            openClosed.style.top = '-47%';
            openClosed.textContent = 'Closed';
            comon();

            items.forEach((elem, index) => {
                if (index >= 0 && index <= 14)  { elem.style.left = '0%'; }
                if (index >= 15 && index <= 29) { elem.style.top = '0%'; }
                if (index >= 30 && index <= 44) { elem.style.right = '0%'; }
                elem.style.transform = 'rotateX(calc(var(--w) * 24deg)) translateZ(350px)';
            })
        }
        else {
            count = 0;
            openClosed.style.left = '0%';
            openClosed.style.top = '0%';
            openClosed.textContent = 'Open';
            go();
            items.forEach((elem, index) => {
                if (index >= 0 && index <= 14) { elem.style.left = '1000%'; }
                if (index >= 15 && index <= 29) { elem.style.top = '1000%'; }
                if (index >= 30 && index <= 44) { elem.style.right = '1000%'; }
                elem.style.transform = 'rotateX(calc(var(--w) * 24deg)) translateZ(0px)';
            })
        }
    }

    // Bolor Nkarnneri Texery => 15 Qankautyamb;
    const winnerList = [0, 24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336, 360];

    rotateSlot.onclick = function () {
        moneyTest -= 30;
        if (moneyTest<= 30) {
            alert('You have not enough money');
            setTimeout(() => {
                window.close(); 
            }, 100);}

        myMoney.textContent = moneyTest + ' ' + '$';


        let a = Math.round(Math.random() * 15); // Amen Sexmeluc Tarber Nkarnneri Texer;
        let b = Math.round(Math.random() * 15); // Amen Sexmeluc Tarber Nkarnneri Texer;
        let c = Math.round(Math.random() * 15); // Amen Sexmeluc Tarber Nkarnneri Texer;
        aside[0].style.transform = `rotateX(${winnerList[a] * 100}deg)`; // Werjin * 100 => Aragutyun; 
        aside[1].style.transform = `rotateX(${winnerList[b] * 100}deg)`; // Werjin * 100 => Aragutyun;
        aside[2].style.transform = `rotateX(${winnerList[c] * 100}deg)`; // Werjin * 100 => Aragutyun;

        // Erb Bolori Nkarnnery Klinen Nuyny;

        if (a == b && b == c) {
            moneyTest += moneyTest;
            myMoney.textContent = moneyTest + ' ' + '$';
            setTimeout(() => {
                go();

                let jackOne = document.createElement('div');
                jackOne.className = 'jackOne';
                container.appendChild(jackOne);

                let jackTwo = document.createElement('div');
                jackTwo.className = 'jackTwo';
                container.appendChild(jackTwo);

                let creates = setInterval(() => {
                    let cent = document.createElement('div');
                    cent.className = 'cent';
                    container.appendChild(cent);
                    cent.style.left = `${Math.round(Math.random() * 50)}%`;

                    setTimeout(() => {
                        cent.style.top = '200%';
                    }, 500);

                    setTimeout(() => {
                        cent.remove();
                    }, 7000);
                }, 30);

                setTimeout(() => { clearInterval(creates) }, 5000);


                setTimeout(() => {
                    jackOne.style.opacity = '1';
                    jackTwo.style.opacity = '1';
                }, 500);

                setTimeout(() => {
                    jackOne.style.opacity = '0';
                    jackTwo.style.opacity = '0';
                }, 5000);

                setTimeout(() => {
                    jackOne.remove();
                    jackTwo.remove();
                    comon();
                }, 7000);

            }, 2000); // 2 Varkyan Ush Tox Gorci Nshwac Paymany;
        }
        
    };
}

