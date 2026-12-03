// функция для создания динамических тегов для дел и добавления их в body
function creatingCase() {
    const affairs = JSON.parse(localStorage.getItem("Мои дела")); // преобразуем JSON в данные из localStorage
    const newCase = affairs[affairs.length-1]; // длина объекта

    const block = document.createElement("div"); // блок для дел
    block.setAttribute("class", "block-default"); // добавляем class
    block.textContent = affairs[affairs.length-1].name; // добавляем текст блоку

    const blockForBtn = document.createElement("div"); // блок для кнопок

    const btnDone = document.createElement("button"); // кнопка "Готово"
    btnDone.setAttribute("class", "btn-done"); // добавляем class
    btnDone.textContent = "Готово"; // добавляем текст кнопке 

    const btnDel = document.createElement("button"); // кнопка "Удалить"
    btnDel.setAttribute("class", "btn-del"); // добавляем class
    btnDel.textContent = "Удалить"; // добавляем текст кнопке

    blockForBtn.append(btnDone, btnDel); // добавляем кнопки в блок
    block.append(blockForBtn); // добавляем блок в блок
    document.body.append(block); // добавляем в body блок

    setupCaseHandlers(block, btnDone, btnDel, newCase) // вызываем функцию для объявления обработчиков у кнопок
}


// функция для обновлений тегов при перезагрузке страницы
function updatingCases() {
    const affairs = JSON.parse(localStorage.getItem("Мои дела")); // преобразуем JSON в данные из localStorage

    for (let elem of affairs) {
        const block = document.createElement("div"); // блок для дел
        block.setAttribute("class", "block-default"); // добавляем class
        block.textContent = elem.name; // добавляем текст блоку

        // если пользователь нажал готово и обновил страницу
        if (elem.done) {
            block.classList.add("block-done"); // подключить класс 
        }

        const blockForBtn = document.createElement("div"); // блок для кнопок

        const btnDone = document.createElement("button"); // кнопка "Готово"
        btnDone.setAttribute("class", "btn-done"); // добавляем class
        btnDone.textContent = "Готово"; // добавляем текст кнопке 

        const btnDel = document.createElement("button"); // кнопка "Удалить"
        btnDel.setAttribute("class", "btn-del"); // добавляем class
        btnDel.textContent = "Удалить"; // добавляем текст кнопке

        blockForBtn.append(btnDone, btnDel); // добавляем кнопки в блок
        block.append(blockForBtn); // добавляем блок в блок
        document.body.append(block); // добавляем в body блок

        setupCaseHandlers(block, btnDone, btnDel, elem); // вызываем функцию для объявления обработчиков у кнопок
    }
}


// функция обработчиков у кнопок (готово и удалить)
function setupCaseHandlers(block, btnDone, btnDel, caseData) {
    // событие при нажатии на кнопку, поменять цвет блоку с делом
    btnDone.addEventListener("click", () => {
        block.classList.toggle("block-done"); // поменять цвет блоку с делом

        // обновить данные у ключа done на true
        const affairs = JSON.parse(localStorage.getItem("Мои дела")); // преобразуем JSON в данные из localStorage

        const updatedAffairs = affairs.map((item) => {
            if (item.id === caseData.id) {
                item.done = !(item.done); // изменяем свойство
            }
            return item // возвращаем сам объект!
            })

            // обновляем в localStorage
            localStorage.setItem("Мои дела", JSON.stringify(updatedAffairs));
        })

    // событие при нажатии на кнопку, удалить блок с делом
    btnDel.addEventListener("click", () => {
        const choice = confirm("Вы уверены что хотите удалить дело?");
        
        // если пользователь выбрал "да"
        if (choice) {
            block.remove(); // удаляем блок

            // удаляем из localStorage
            const affairs = JSON.parse(localStorage.getItem("Мои дела")); // преобразуем JSON в данные из localStorage

            const updatedAffairs = affairs.filter((item) => {
                return item.id !== caseData.id
            })

            // обновляем в localStorage
            localStorage.setItem("Мои дела", JSON.stringify(updatedAffairs));
        }
    })
}

const clear = document.getElementById("clear"); // кнопка очистить
const form = document.getElementById("form"); // форма

// событие обновления страницы и полной прогрузки
window.addEventListener("load", () => {
    // если localStorage пуст
    if (localStorage.getItem("Мои дела") === null) {
        // то создаем в localStorage пару ключ-значение, где в качестве значения - []
        localStorage.setItem("Мои дела", JSON.stringify([]));
    }
    else {
        // иначе вызываем функцию, которая обновляет блоки с делами
        updatingCases();
    }
})


// событие при нажатии на кнопку, очистить список дел
clear.addEventListener("click", () => {
    localStorage.clear(); // очистка localStorage
    location.reload(); // перезагрузка страницы (чтобы сразу сработало событие load)
})


// событие при нажатии на кнопку с типом submit, добавить дело
form.addEventListener("submit", (event) => {
    event.preventDefault(); // убираем перезагрузку страницы

    const data = new FormData(form);
    let arrWithObj = JSON.parse(localStorage.getItem("Мои дела")); // преобразуем JSON в данные из localStorage

    // проверяем, чтобы пользователь не ввел только пробелы или ничего
    if (data.get("inputField").trim()) {
        const obj = {}; // объект, который будет хранить информацию о делах (name, done, id)

        obj.name = data.get("inputField"); // то что ввел пользователь в поле
        obj.done = false; // false - не выполнено, true - выполнено, нажав на кнопку "Готово"
        obj.id = crypto.randomUUID(); // генерируем id

        arrWithObj.push(obj); // добавляем в массив новый объект для localStorage
        localStorage.setItem("Мои дела", JSON.stringify(arrWithObj)); // сохраняем данные в localStorage

        creatingCase(); // вызываем функцию, которая отобразит блок с делом на экране 
    }
    else {
        alert("Неверный ввод!");
    }
    // querySelector() - метод, который ищет первый подходящий элемент внутри form
    form.querySelector('[name="inputField"]').value = ''; // сбросить ввод в поле 
})