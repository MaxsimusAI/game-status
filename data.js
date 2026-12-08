// Status page of launching the games on platforms (https://maxsimusai.github.io/game-status/).
// The object below is strict JSON: status.mjs reads and rewrites it. Do not add comments inside it.
// Cell: "na" or { status, note, date, history: [[ "YYYY-MM-DD", "event" ], ...] }.
// status: done | progress | wait | todo | off ("off" = decided not to do; not counted).
// note: a few words shown under the status. date: the day it was done (only for done).
window.DASHBOARD_DATA = {
  "title": "Выход на площадки",
  "subtitle": "Где сейчас каждая версия игры: площадки, партнёрка, платежи, серверы. Нажмите на ячейку — история с датами.",
  "updatedAt": "2026-12-09",
  "startDate": "2026-10-25",
  "startTitle": "Старт проекта с 25 октября",
  "columns": [
    {
      "id": "bt-cis",
      "title": "Битва Титанов СНГ",
      "cls": "col-bt-cis"
    },
    {
      "id": "bt-en",
      "title": "Битва Титанов зарубежная",
      "cls": "col-bt-en"
    },
    {
      "id": "ti-cis",
      "title": "Titan Idols СНГ",
      "cls": "col-ti-cis"
    },
    {
      "id": "ti-en",
      "title": "Titan Idols зарубежная",
      "cls": "col-ti-en"
    }
  ],
  "sections": [
    {
      "id": "socials",
      "number": "01",
      "title": "Игровые площадки и соцсети",
      "icon": "globe",
      "rows": [
        {
          "id": "soc-yandex",
          "title": "Яндекс Игры",
          "cells": {
            "bt-cis": {
              "status": "progress",
              "note": "3-й отказ, готовим новый архив",
              "history": [
                [
                  "2026-10-29",
                  "Черновик в кабинете Overmobile, архив собран"
                ],
                [
                  "2026-11-03",
                  "Отказ модерации № 1"
                ],
                [
                  "2026-11-30",
                  "Отказ модерации № 2"
                ],
                [
                  "2026-12-01",
                  "Загружен исправленный архив"
                ],
                [
                  "2026-12-07",
                  "Отказ № 3: модерация прислала замечания по старой сборке от 30.11"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-vk",
          "title": "ВКонтакте",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Модерация с 23.10",
              "history": [
                [
                  "2026-10-23",
                  "Отправлено на модерацию"
                ],
                [
                  "2026-11-11",
                  "Игра в ВК через основной сайт; покупки через Overmobile ждут их ответа"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-ok",
          "title": "Одноклассники",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Модерация с 23.10",
              "history": [
                [
                  "2026-10-23",
                  "Отправлено на модерацию"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-moimir",
          "title": "Мой Мир",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Код готов, ждём ключи Overmobile",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: iframe, оплата мэйликами, договор с документами"
                ],
                [
                  "2026-12-08",
                  "Договоры и кабинеты ведёт Overmobile; начали код"
                ],
                [
                  "2026-12-08",
                  "Вход и покупки мэйликами сделаны и проверены; ждём от Overmobile приложение и ключи"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-fotostrana",
          "title": "Фотострана",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Код готов, ждём ключи и ответы Overmobile",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: сначала одобрение координаторов"
                ],
                [
                  "2026-12-08",
                  "Договоры и кабинеты ведёт Overmobile"
                ],
                [
                  "2026-12-09",
                  "Вход и покупки Фотомани сделаны и проверены; ждём приложение, ключи и ответы Overmobile"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-vkplay",
          "title": "VK Play",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "Можно через GamePush",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: это магазин ПК-игр, браузерный путь не найден"
                ],
                [
                  "2026-12-09",
                  "Уточнили: через GamePush VK Play принимает браузерные игры с покупками"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-spaces",
          "title": "Spaces",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Ждём от Overmobile описание входа",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: открытых правил для разработчиков нет"
                ],
                [
                  "2026-12-09",
                  "Изучили описание партнёрки: есть только оплата, вход не описан; попросили у Overmobile"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-exeru",
          "title": "EXE.RU",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Код готов, ждём ключи и ответы Overmobile",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: договор, документы, высокие требования к нагрузке"
                ],
                [
                  "2026-12-08",
                  "Договоры и кабинеты ведёт Overmobile"
                ],
                [
                  "2026-12-09",
                  "Вход и покупки EXE.RU сделаны и проверены; ждём приложение, ключи и ответы Overmobile"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-telegram",
          "title": "Telegram (каталоги игр)",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Apps Center, PlayDeck: нет ответа",
              "history": [
                [
                  "2026-10-21",
                  "Заявки в Telegram Apps Center и PlayDeck"
                ],
                [
                  "2026-10-23",
                  "TON App отказал: игра не связана с TON"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-crazygames",
          "title": "CrazyGames",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "wait",
              "note": "Сервер в Европе",
              "history": [
                [
                  "2026-10-23",
                  "Подана заявка (Basic Launch)"
                ],
                [
                  "2026-10-24",
                  "Повторная подача с исправлениями"
                ],
                [
                  "2026-11-11",
                  "Игра на CrazyGames в Basic Launch; Full Launch — после покупок и рекламы"
                ],
                [
                  "2026-12-01",
                  "Xsolla для зарубежной версии подключена"
                ],
                [
                  "2026-12-03",
                  "Покупки на CrazyGames включены только для тестеров"
                ],
                [
                  "2026-12-08",
                  "Архив собран из последнего выпуска; попросили у партнёра сервер в Европе"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "soc-playgama",
          "title": "Playgama",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "off",
              "note": "Решили не делать",
              "history": [
                [
                  "2026-10-23",
                  "Подана заявка"
                ],
                [
                  "2026-12-08",
                  "Решили не делать"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": "na"
          }
        },
        {
          "id": "soc-gamemonetize",
          "title": "GameMonetize",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "todo",
              "note": "Архив готов, не загружен",
              "history": [
                [
                  "2026-10-26",
                  "Архив собран, в кабинет не загружен"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": "na"
          }
        },
        {
          "id": "soc-itch",
          "title": "itch.io и Newgrounds",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "done",
              "date": "2026-10-24",
              "note": "Без покупок и рекламы",
              "history": [
                [
                  "2026-10-24",
                  "Опубликовано, без покупок и рекламы"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": "na"
          }
        },
        {
          "id": "soc-gamejolt",
          "title": "Game Jolt",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "todo",
              "note": "Публикация не проверена",
              "history": [
                [
                  "2026-10-24",
                  "Игра допущена на сайт; публикацию не проверяли"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": "na"
          }
        },
        {
          "id": "soc-frvr",
          "title": "FRVR",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-cis": "na",
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "soc-mocospace",
          "title": "MocoSpace",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "wait",
              "note": "Ждём от Overmobile описание входа",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: открытого входа для игр нет"
                ],
                [
                  "2026-12-09",
                  "Изучили описание партнёрки: есть только оплата, вход не описан; оплата готова к работе, как у Фотостраны"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "soc-r2games",
          "title": "R2Games",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "wait",
              "note": "Нужен договор с издателем через Overmobile",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: это издатель, нужен прямой договор"
                ],
                [
                  "2026-12-09",
                  "Изучили описание партнёрки: есть только оплата, вход не описан; R2Games — издатель, спросили Overmobile"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "soc-gamepush",
          "title": "GamePush",
          "cells": {
            "bt-cis": {
              "status": "wait",
              "note": "Посредник: Pikabu и др. площадки",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: посредник, повторяет ВК, ОК, Яндекс"
                ],
                [
                  "2026-12-09",
                  "Уточнили: GamePush — не площадка, а сервис для выхода на много площадок сразу (Pikabu, Kongregate, Y8 и др.); оплата через него идёт в Overmobile"
                ],
                [
                  "2026-12-09",
                  "Разобрали площадки: стоит Pikabu, Билайн, VK Play, Kongregate; только реклама — Y8, GamePix, GameDistribution, Poki; не подходят — CoolMath, Playdia, SmartMarket, MSN"
                ]
              ]
            },
            "bt-en": {
              "status": "wait",
              "note": "Посредник: Kongregate, Y8 и др.",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: посредник, повторяет CrazyGames и др."
                ],
                [
                  "2026-12-09",
                  "Уточнили: GamePush — не площадка, а сервис для выхода на много площадок сразу (Pikabu, Kongregate, Y8 и др.); оплата через него идёт в Overmobile"
                ],
                [
                  "2026-12-09",
                  "Разобрали площадки: стоит Pikabu, Билайн, VK Play, Kongregate; только реклама — Y8, GamePix, GameDistribution, Poki; не подходят — CoolMath, Playdia, SmartMarket, MSN"
                ]
              ]
            },
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "soc-kongregate",
          "title": "Kongregate",
          "cells": {
            "bt-cis": "na",
            "bt-en": {
              "status": "todo",
              "note": "Можно через GamePush",
              "history": [
                [
                  "2026-12-09",
                  "Разобрали площадки GamePush: покупки есть, подходит нам"
                ]
              ]
            },
            "ti-cis": "na",
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "soc-beeline",
          "title": "Билайн (игры)",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "Можно через GamePush",
              "history": [
                [
                  "2026-12-09",
                  "Разобрали площадки GamePush: покупки есть, подходит нам"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "soc-pikabu",
          "title": "Pikabu Games",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "Можно через GamePush",
              "history": [
                [
                  "2026-12-09",
                  "Разобрали площадки GamePush: покупки есть, подходит нам"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        }
      ]
    },
    {
      "id": "stores",
      "number": "02",
      "title": "Магазины приложений",
      "icon": "phone",
      "rows": [
        {
          "id": "app-rustore",
          "title": "RuStore",
          "cells": {
            "bt-cis": {
              "status": "progress",
              "note": "Нужна нативная версия",
              "history": [
                [
                  "2026-12-08",
                  "Взяли в работу"
                ],
                [
                  "2026-12-08",
                  "Изучили требования: только приложение Android, оплата RuStore Pay"
                ],
                [
                  "2026-12-08",
                  "Договоры и кабинеты ведёт Overmobile"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "app-googleplay",
          "title": "Google Play",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "Нативная версия делается отдельно"
            },
            "bt-en": {
              "status": "todo",
              "note": "Нативная версия делается отдельно"
            },
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "app-appstore",
          "title": "App Store",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "После нативной версии"
            },
            "bt-en": {
              "status": "todo",
              "note": "После нативной версии"
            },
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "app-huawei",
          "title": "Huawei AppGallery",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "После нативной версии"
            },
            "bt-en": {
              "status": "todo",
              "note": "После нативной версии"
            },
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        },
        {
          "id": "app-xiaomi",
          "title": "Xiaomi GetApps",
          "cells": {
            "bt-cis": {
              "status": "todo",
              "note": "После нативной версии"
            },
            "bt-en": {
              "status": "todo",
              "note": "После нативной версии"
            },
            "ti-cis": {
              "status": "todo",
              "note": "Не начато"
            },
            "ti-en": {
              "status": "todo",
              "note": "Не начато"
            }
          }
        }
      ]
    },
    {
      "id": "partner",
      "number": "03",
      "title": "Партнёрка",
      "icon": "handshake",
      "rows": [
        {
          "id": "prt-project",
          "title": "Завести проект в партнёрке",
          "cells": {
            "bt-cis": {
              "status": "done",
              "date": "2026-11-03",
              "history": [
                [
                  "2026-11-03",
                  "Проект заведён"
                ]
              ]
            },
            "bt-en": {
              "status": "done",
              "date": "2026-11-19",
              "history": [
                [
                  "2026-11-19",
                  "Проект заведён"
                ]
              ]
            },
            "ti-cis": {
              "status": "todo",
              "note": "Жду"
            },
            "ti-en": {
              "status": "todo",
              "note": "Жду"
            }
          }
        }
      ]
    },
    {
      "id": "payments",
      "number": "04",
      "title": "Платёжки",
      "icon": "card",
      "rows": [
        {
          "id": "pay-yookassa",
          "title": "ЮKassa",
          "cells": {
            "bt-cis": {
              "status": "done",
              "date": "2026-11-03",
              "history": [
                [
                  "2026-11-03",
                  "Подключена"
                ]
              ]
            },
            "bt-en": "na",
            "ti-cis": {
              "status": "todo",
              "note": "Жду"
            },
            "ti-en": "na"
          }
        },
        {
          "id": "pay-xsolla",
          "title": "Xsolla",
          "cells": {
            "bt-cis": {
              "status": "done",
              "date": "2026-11-19",
              "history": [
                [
                  "2026-11-19",
                  "Подключена"
                ]
              ]
            },
            "bt-en": {
              "status": "done",
              "date": "2026-12-01",
              "history": [
                [
                  "2026-12-01",
                  "Подключена"
                ],
                [
                  "2026-12-03",
                  "Первая настоящая покупка на сайте прошла"
                ],
                [
                  "2026-12-04",
                  "Покупки на сайте eu.godwar.mobi открыты всем"
                ]
              ]
            },
            "ti-cis": {
              "status": "todo",
              "note": "Жду"
            },
            "ti-en": {
              "status": "todo",
              "note": "Жду"
            }
          }
        }
      ]
    },
    {
      "id": "servers",
      "number": "05",
      "title": "Сервер",
      "icon": "server",
      "rows": [
        {
          "id": "srv-world",
          "title": "Игровой сервер",
          "cells": {
            "bt-cis": {
              "status": "done",
              "date": "2026-10-27",
              "history": [
                [
                  "2026-10-27",
                  "Сервер готов"
                ],
                [
                  "2026-10-29",
                  "Переехали на сервер Overmobile"
                ]
              ]
            },
            "bt-en": {
              "status": "wait",
              "note": "Сервер в Европе",
              "history": [
                [
                  "2026-10-29",
                  "Мир EU пока на сервере Overmobile в Санкт-Петербурге"
                ],
                [
                  "2026-12-08",
                  "Попросили у партнёра сервер в Европе"
                ]
              ]
            },
            "ti-cis": {
              "status": "todo",
              "note": "Ещё сам не написал Вите"
            },
            "ti-en": {
              "status": "todo",
              "note": "Ещё сам не написал Вите"
            }
          }
        }
      ]
    }
  ],
  "questionsTitle": "Вопросы к Overmobile",
  "questionsAsked": "2026-12-09",
  "questions": [
    {
      "title": "Мой Мир",
      "items": [
        "Создать приложение (godwar.mobi/?mm=1), прислать ID и два ключа",
        "Что приходит нам при оплате: товар, сумма, номер операции?",
        "Как отмечены тестовые платежи?",
        "Пара игрока: MOIMIR или MAILRU?"
      ]
    },
    {
      "title": "Фотострана",
      "items": [
        "Одобрение и договор, приложение (godwar.mobi/?fs=1), ID и два ключа",
        "Окно Фотостраны само списывает деньги? Если да — спишем дважды",
        "Курс: сколько рублей в 1 Фотомани?",
        "После списания вы шлёте ещё уведомление? В рублях или Фотомани?",
        "Как отмечены тестовые аккаунты?"
      ]
    },
    {
      "title": "EXE.RU",
      "items": [
        "Договор, приложение (godwar.mobi/?exe=1), ID и ключ",
        "Как ваш сервер спрашивает у игры товар и цену?",
        "Что приходит нам после покупки: товар, номер операции?",
        "Как отмечены тестовые покупки?"
      ]
    },
    {
      "title": "ВКонтакте",
      "items": [
        "Тот же вопрос с 11.11: как вы спрашиваете у игры товар (get_item)?"
      ]
    },
    {
      "title": "Spaces",
      "items": [
        "Как игрок входит и как открыть оплату — как у вашей «Небоскреб мечты»",
        "ID приложения и ключ"
      ]
    },
    {
      "title": "MocoSpace",
      "items": [
        "Как игрок входит и как открыть оплату золотом",
        "Это зарубежный мир (игра 98)? ID и секрет"
      ]
    },
    {
      "title": "R2Games",
      "items": [
        "Берёт ли R2Games чужие игры? Договор через вас?",
        "Как R2Games передаёт игроку вход в игру?"
      ]
    },
    {
      "title": "GamePush",
      "items": [
        "Вы работаете с GamePush сами (платежи к вам) или через их выкладку (они берут 30%)?",
        "Можно ли через вас выйти на Pikabu Games, Билайн, VK Play, Kongregate?"
      ]
    },
    {
      "title": "CrazyGames",
      "items": [
        "Сервер в Европе — когда будет?"
      ]
    }
  ]
};
