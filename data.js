// Status page of launching the games on platforms (https://maxsimusai.github.io/game-status/).
// The object below is strict JSON: status.mjs reads and rewrites it. Do not add comments inside it.
// Cell: "na" or { status, note, date, history: [[ "YYYY-MM-DD", "event" ], ...] }.
// status: done | progress | wait | todo | off ("off" = decided not to do; not counted).
// note: a few words shown under the status. date: the day it was done (only for done).
window.DASHBOARD_DATA = {
  "title": "Выход на площадки",
  "subtitle": "Где сейчас каждая версия игры: площадки, партнёрка, платежи, серверы. Нажмите на ячейку — история с датами.",
  "updatedAt": "2026-12-16",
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
              "status": "done",
              "note": "Опубликовано",
              "date": "2026-12-15",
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
                ],
                [
                  "2026-12-10",
                  "Загружен новый архив (выпуск 285); тестовые покупки прошли"
                ],
                [
                  "2026-12-11",
                  "Отказ модерации № 4: в игре видно слово «Яндекс» (кнопка и строка входа)"
                ],
                [
                  "2026-12-11",
                  "Собран новый архив без слова «Яндекс»"
                ],
                [
                  "2026-12-11",
                  "Загружен новый архив без слова «Яндекс»"
                ],
                [
                  "2026-12-11",
                  "Отправлено на модерацию (архив без слова «Яндекс»)"
                ],
                [
                  "2026-12-15",
                  "Модерация пройдена, игра опубликована"
                ],
                [
                  "2026-12-15",
                  "Опубликованная игра не подключается к серверу (новый адрес Яндекса не разрешён на сервере); исправлено, ждёт выпуска"
                ],
                [
                  "2026-12-15",
                  "Исправление выпущено: опубликованная игра подключается к серверу"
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
              "status": "progress",
              "note": "Нужно: отправить на модерацию, ответ Overmobile по оплате",
              "history": [
                [
                  "2026-10-23",
                  "Отправлено на модерацию"
                ],
                [
                  "2026-11-11",
                  "Игра в ВК через основной сайт; покупки через Overmobile ждут их ответа"
                ],
                [
                  "2026-12-09",
                  "Приложение ВК привязано к кабинету Overmobile"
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
              "note": "Нужно: одобрение модерации",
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
              "note": "Нужно: приложение и ключи от Overmobile",
              "history": [
                [
                  "2026-12-08",
                  "Код входа и оплаты готов; запросили у Overmobile приложение и ключи"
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
              "status": "progress",
              "note": "Нужно: адрес оплаты у Фотостраны, ключ Фотостраны в ППС (игра 46), отправка на модерацию",
              "history": [
                [
                  "2026-12-09",
                  "Код входа и оплаты готов; запросили у Overmobile договор, приложение и ключи"
                ],
                [
                  "2026-12-15",
                  "Код по документации Фотостраны готов: окно покупки Фотостраны, 1 ФМ = 14,77 ₽ (не выпущено)"
                ],
                [
                  "2026-12-15",
                  "Договор Overmobile с Фотостраной подписан; приложение godofwar (1573960) заведено в кабинете Overmobile, ещё не заполнено"
                ],
                [
                  "2026-12-15",
                  "Кабинет Фотостраны заполнен: тексты, адрес игры, логотип, иконки, баннеры, 5 скриншотов (на модерацию не отправлено)"
                ],
                [
                  "2026-12-15",
                  "Создано сообщество приложения на Фотостране (355616) и привязано к приложению"
                ],
                [
                  "2026-12-15",
                  "Ключи приложения записаны в настройки сервера godwar.mobi (вступят в силу с выпуском)"
                ],
                [
                  "2026-12-15",
                  "Код и ключи выпущены на godwar.mobi"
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
              "status": "progress",
              "note": "Нужно: VK Play в ППС (игра 46), ответ Overmobile по сверке суммы, отправка на проверку",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile про выход через GamePush"
                ],
                [
                  "2026-12-14",
                  "Доступ в кабинет разработчика VK Play, игра 52328 заведена"
                ],
                [
                  "2026-12-14",
                  "Код игры для VK Play готов (вход, окно оплаты VK Play через ППС), не выпущен"
                ],
                [
                  "2026-12-14",
                  "Кабинет VK Play заполнен: страница, картинки, 6 скриншотов, адрес игры и оплаты (на проверку не отправлено)"
                ],
                [
                  "2026-12-14",
                  "Ключ игры VK Play записан в настройки сервера godwar.mobi (вступит в силу с выпуском)"
                ],
                [
                  "2026-12-15",
                  "Код игры для VK Play выпущен на godwar.mobi (покупки выключены до ответа Overmobile)"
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
              "note": "Нужно: описание входа и ключи",
              "history": [
                [
                  "2026-12-09",
                  "Запросили у Overmobile описание входа и ключи"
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
              "status": "progress",
              "note": "Нужно: повторная проверка покупки с Overmobile",
              "history": [
                [
                  "2026-12-09",
                  "Код входа и оплаты готов; запросили у Overmobile договор, приложение и ключ"
                ],
                [
                  "2026-12-09",
                  "Overmobile дал доступ в кабинет; приложение 816 настроено: адрес игры, адрес оплаты, описание, соглашение, иконки"
                ],
                [
                  "2026-12-09",
                  "Код игры выпущен на godwar.mobi; приложение включено и отправлено на проверку"
                ],
                [
                  "2026-12-14",
                  "EXE.RU: окно оплаты не открывается — адрес оплаты ППС отвечает «Game is not configured for EXE.RU»; в игре отказ оплаты теперь показывается"
                ],
                [
                  "2026-12-15",
                  "Overmobile включил EXE.RU в ППС; в игре исправлен вызов окна покупки (не выпущено)"
                ],
                [
                  "2026-12-15",
                  "По журналу ППС найдена и исправлена вторая ошибка: запрос товара на главный адрес игры (не выпущено)"
                ],
                [
                  "2026-12-15",
                  "Исправления выпущены на godwar.mobi"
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
              "note": "Нужно: ответ Apps Center и PlayDeck",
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
              "note": "Нужно: удалить игру и подать заново, новый архив готов",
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
                ],
                [
                  "2026-12-09",
                  "Мир EU переехал на сервер в Германии"
                ],
                [
                  "2026-12-10",
                  "В кабинете CrazyGames: игра отклонена после Basic Launch — не набраны показатели пробного запуска"
                ],
                [
                  "2026-12-10",
                  "Архив исправлен (картинки богов) и подготовлен для загрузки"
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
              "note": "Нужно: загрузить архив в кабинет",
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
              "note": "Без покупок и рекламы",
              "date": "2026-10-24",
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
              "note": "Нужно: проверить публикацию",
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
              "note": "Нужно: договор и код"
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
              "note": "Нужно: описание входа и ключи",
              "history": [
                [
                  "2026-12-09",
                  "Запросили у Overmobile описание входа и ключи"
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
              "note": "Нужно: договор с издателем",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile про договор с R2Games"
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
              "note": "Нужно: ответ Overmobile, как работаем",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile, как работать через GamePush"
                ]
              ]
            },
            "bt-en": {
              "status": "wait",
              "note": "Нужно: ответ Overmobile, как работаем",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile, как работать через GamePush"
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
              "note": "Нужно: договор, ключи, код",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile про выход через GamePush"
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
              "note": "Нужно: договор, ключи, код",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile про выход через GamePush"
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
              "note": "Нужно: договор, ключи, код",
              "history": [
                [
                  "2026-12-09",
                  "Спросили Overmobile про выход через GamePush"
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
              "status": "todo",
              "note": "Нужно: нативная версия, ключи"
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
              "note": "Нужно: нативная версия (делается)"
            },
            "bt-en": {
              "status": "todo",
              "note": "Нужно: нативная версия (делается)"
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
              "note": "Нужно: нативная версия"
            },
            "bt-en": {
              "status": "todo",
              "note": "Нужно: нативная версия"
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
              "note": "Нужно: нативная версия"
            },
            "bt-en": {
              "status": "todo",
              "note": "Нужно: нативная версия"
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
              "note": "Нужно: нативная версия"
            },
            "bt-en": {
              "status": "todo",
              "note": "Нужно: нативная версия"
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
              "note": "Нужно: проект в партнёрке"
            },
            "ti-en": {
              "status": "progress",
              "note": "Нужно: проект в партнёрке (иконка и платёжный адрес https://godrpg.com/api/om/pay готовы)",
              "history": [
                [
                  "2026-12-16",
                  "Подготовлены иконка проекта и платёжный адрес для партнёрки"
                ]
              ]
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
              "note": "Нужно: подключить"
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
              "note": "Нужно: подключить"
            },
            "ti-en": {
              "status": "todo",
              "note": "Нужно: подключить"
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
              "status": "done",
              "date": "2026-12-09",
              "history": [
                [
                  "2026-10-29",
                  "Мир EU пока на сервере Overmobile в Санкт-Петербурге"
                ],
                [
                  "2026-12-08",
                  "Попросили у партнёра сервер в Европе"
                ],
                [
                  "2026-12-09",
                  "Получен сервер в Германии; сервер настроен под мир EU"
                ],
                [
                  "2026-12-09",
                  "Overmobile открыл порты 80 и 443 на новом сервере"
                ],
                [
                  "2026-12-09",
                  "Выпущен новый токен DNS"
                ],
                [
                  "2026-12-09",
                  "Мир EU переехал на сервер в Германии"
                ]
              ]
            },
            "ti-cis": {
              "status": "todo",
              "note": "Нужно: сервер (домен ru.godrpg.com куплен)",
              "history": [
                [
                  "2026-12-15",
                  "Titan Idols: тестовая копия для друзей запущена на сервере в Германии (только гости, без оплат; не запуск игры)"
                ],
                [
                  "2026-12-16",
                  "Куплен домен ru.godrpg.com для СНГ-версии"
                ]
              ]
            },
            "ti-en": {
              "status": "progress",
              "note": "Нужно: номер проекта и ключ партнёрки, ключи входа (Google, Telegram); www.godrpg.com направить на 144.76.47.207",
              "history": [
                [
                  "2026-12-16",
                  "Партнёр выделил сервер в Германии (144.76.47.207) и купил домен godrpg.com для зарубежной версии"
                ],
                [
                  "2026-12-16",
                  "Игра поставлена на сервер: https://godrpg.com открывается, вход гостем, бой и сохранение проверены; оплата и вход через сервисы пока выключены"
                ]
              ]
            }
          }
        }
      ]
    },
    {
      "id": "ads",
      "number": "06",
      "title": "Реклама",
      "icon": "megaphone",
      "rows": [
        {
          "id": "ads-traffic",
          "title": "Реклама, закупка трафика",
          "cells": {
            "bt-cis": {
              "status": "progress",
              "history": [
                [
                  "2026-11-14",
                  "Отправлен запрос на покупку трафика"
                ],
                [
                  "2026-12-14",
                  "Отправлены баннеры и видеоролики"
                ]
              ]
            },
            "bt-en": {
              "status": "progress",
              "history": [
                [
                  "2026-11-14",
                  "Отправлен запрос на покупку трафика"
                ],
                [
                  "2026-12-14",
                  "Отправлены баннеры и видеоролики"
                ]
              ]
            },
            "ti-cis": {
              "status": "progress",
              "history": [
                [
                  "2026-11-14",
                  "Отправлен запрос на покупку трафика"
                ],
                [
                  "2026-12-14",
                  "Отправлены баннеры и видеоролики"
                ]
              ]
            },
            "ti-en": {
              "status": "progress",
              "history": [
                [
                  "2026-11-14",
                  "Отправлен запрос на покупку трафика"
                ],
                [
                  "2026-12-14",
                  "Отправлены баннеры и видеоролики"
                ]
              ]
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
        "Создать приложение (godwar.mobi/?mm=1), прислать ID и два ключа"
      ]
    },
    {
      "title": "Фотострана",
      "items": [
        "Ключ Фотостраны для игры 46 в ППС (серверный ключ приложения godofwar)",
        "Сообщить Фотостране адрес оплаты: partner.overmobile.ru/v2/payment/fotostrana/46",
        "В каком виде ППС шлёт игре платёж Фотостраны: валюта и единицы суммы, номер товара, forwardData"
      ]
    },
    {
      "title": "EXE.RU",
      "items": [
        "После нашего выпуска — повторить тестовую покупку и проверить, дошёл ли buy_item"
      ]
    },
    {
      "title": "ВКонтакте",
      "items": [
        "Вопросов нет: формат взяли из вашей документации"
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
