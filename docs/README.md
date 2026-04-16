# TeachAssist - Первый технический срез

## Описание

TeachAssist — веб-приложение для помощи преподавателю университета в управлении расписанием занятий, контроле посещаемости студентов, выполнении заданий и аттестации.

## Стек технологий

- **Frontend**: VueJS 3, Vuetify 3, Vite, Pinia, Vue Router
- **Backend**: ASP.NET Core 10, Entity Framework Core
- **Database**: PostgreSQL
- **Testing**: xUnit, Microsoft.EntityFrameworkCore.InMemory

## Архитектура проекта

```
teachassist-3-1/
├── backend/
│   ├── TeachAssist.Api.csproj      # Основной проект API
│   ├── Program.cs                   # Точка входа
│   ├── appsettings.json             # Конфигурация
│   ├── domain/
│   │   ├── TeachAssist.Domain.csproj
│   │   ├── Models/Group.cs          # Модель DomainGroup
│   │   └── Data/AppDbContext.cs     # DomainDbContext
│   ├── Api/
│   │   ├── Controllers/
│   │   │   └── GroupsController.cs  # CRUD для групп
│   │   └── DTOs/
│   │       └── GroupDtos.cs        # DTOs
│   ├── Migrations/                  # EF Core миграции
│   └── Api.Tests/                   # Unit тесты
├── frontend/
│   ├── vite.config.js               # Конфигурация Vite
│   ├── package.json
│   └── src/
│       ├── main.js                  # Инициализация Vue
│       ├── App.vue                  # Корневой компонент
│       ├── router/index.js          # Роутер
│       ├── stores/groups.js         # Pinia store
│       └── views/
│           ├── Dashboard.vue       # Заглавная страница
│           └── Groups.vue          # CRUD страница групп
└── docs/
    └── README.md
```

## Реализованный функционал (Срез 1)

### Backend API

#### Группы студентов (CRUD)

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/groups` | Получить все группы |
| GET | `/api/groups/{id}` | Получить группу по ID |
| POST | `/api/groups` | Создать новую группу |
| PUT | `/api/groups/{id}` | Обновить группу |
| DELETE | `/api/groups/{id}` | Удалить группу |

#### Модель Group

```csharp
public class Group
{
    public int Id { get; set; }
    public string Name { get; set; }      // Название группы
    public int YearStarted { get; set; } // Год поступления
}
```

### Frontend

#### Страница Dashboard
- Заглавная страница с приветствием
- Карточки быстрого доступа к разделам
- Навигация между страницами

#### Страница Groups (CRUD)
- Таблица со списком групп
- Добавление новой группы
- Редактирование существующей группы
- Удаление группы
- Форма с валидацией

## Запуск

### Backend

```bash
cd backend
dotnet run
# API доступно на http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend доступно на http://localhost:5173
```

Vite настроен с проксированием `/api` запросов на `http://localhost:5000`.

## База данных

- **Host**: localhost
- **Port**: 5433
- **Database**: teachassist_3_1
- **Username**: postgres
- **Password**: postgres

### Миграции

```bash
cd backend
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## Тесты

```bash
cd backend
dotnet test
# 10 тестов для GroupsController
```

### Список тестов

1. `GetGroups_ReturnsEmptyList` — пустой список при отсутствии групп
2. `GetGroups_ReturnsAllGroups` — возвращает все группы
3. `GetGroup_ReturnsNotFound` — 404 для несуществующей группы
4. `GetGroup_ReturnsGroup_WhenExists` — возврат группы по ID
5. `CreateGroup_ReturnsCreatedGroup` — создание группы
6. `UpdateGroup_ReturnsNotFound_WhenGroupDoesNotExist` — 404 при обновлении несуществующей
7. `UpdateGroup_ReturnsUpdatedGroup_WhenGroupExists` — обновление группы
8. `DeleteGroup_ReturnsNotFound_WhenGroupDoesNotExist` — 404 при удалении несуществующей
9. `DeleteGroup_ReturnsNoContent_WhenGroupExists` — удаление группы
10. `GetGroups_OrdersByYearStartedThenName` — сортировка по году и названию

## Следующие шаги (Sprint 2)

- [ ] Расписание занятий
- [ ] Журнал посещаемости
- [ ] Управление заданиями
- [ ] Аттестация студентов
- [ ] Надбавки за активность
