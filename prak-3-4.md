# Практическая работа 3-4: Добавление студентов в группу

## Цель работы

Добавить в проект TeachAssist функциональность просмотра и редактирования списка студентов группы.

## Выполненные изменения

### Backend

#### Новые файлы

| Файл | Описание |
|------|---------|
| `backend/domain/Models/Student.cs` | Модель Student (Id, FirstName, LastName, Email?, GroupId) |
| `backend/Api/DTOs/StudentDtos.cs` | DTOs: StudentDto, CreateStudentDto, UpdateStudentDto |
| `backend/Api/Controllers/StudentsController.cs` | CRUD контроллер для студентов |
| `backend/Api.Tests/StudentsControllerTests.cs` | 13 unit тестов |

#### Изменённые файлы

| Файл | Изменение |
|------|-----------|
| `backend/domain/Models/Group.cs` | Добавлено свойство `ICollection<Student> Students` |
| `backend/domain/Data/AppDbContext.cs` | Добавлен `DbSet<Student>`, настроен FK с каскадным удалением |
| `backend/Migrations/` | Добавлена миграция `AddStudents` |

#### API Endpoints

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/groups/{groupId}/students` | Получить студентов группы |
| GET | `/api/students/{id}` | Получить студента по ID |
| POST | `/api/students` | Создать студента |
| PUT | `/api/students/{id}` | Обновить студента |
| DELETE | `/api/students/{id}` | Удалить студента |

### Frontend

#### Новые файлы

| Файл | Описание |
|------|---------|
| `frontend/src/stores/students.js` | Pinia store для работы со студентами |
| `frontend/src/views/GroupDetail.vue` | Страница просмотра студентов группы |

#### Изменённые файлы

| Файл | Изменение |
|------|-----------|
| `frontend/src/router/index.js` | Добавлен маршрут `/groups/:id` |
| `frontend/src/views/Groups.vue` | Добавлена кнопка "Students" для навигации |

### Тесты

Всего: **23 теста** (10 GroupsController + 13 StudentsController)

#### StudentsControllerTests

1. `GetStudentsByGroup_ReturnsNotFound_WhenGroupDoesNotExist`
2. `GetStudentsByGroup_ReturnsEmptyList_WhenNoStudentsInGroup`
3. `GetStudentsByGroup_ReturnsAllStudents_WhenStudentsExist`
4. `GetStudentsByGroup_ReturnsOnlyStudentsFromGroup`
5. `GetStudent_ReturnsNotFound_WhenStudentDoesNotExist`
6. `GetStudent_ReturnsStudent_WhenExists`
7. `CreateStudent_ReturnsBadRequest_WhenGroupDoesNotExist`
8. `CreateStudent_ReturnsCreatedStudent`
9. `UpdateStudent_ReturnsNotFound_WhenStudentDoesNotExist`
10. `UpdateStudent_ReturnsUpdatedStudent`
11. `DeleteStudent_ReturnsNotFound_WhenStudentDoesNotExist`
12. `DeleteStudent_ReturnsNoContent_WhenStudentExists`
13. `GetStudentsByGroup_OrdersByLastNameThenFirstName`

## Структура проекта (после изменений)

```
teachassist-3-1/
├── backend/
│   ├── TeachAssist.Api.csproj
│   ├── Program.cs
│   ├── appsettings.json
│   ├── domain/
│   │   ├── TeachAssist.Domain.csproj
│   │   ├── Models/
│   │   │   ├── Group.cs           (изменён)
│   │   │   └── Student.cs        (новый)
│   │   └── Data/AppDbContext.cs  (изменён)
│   ├── Api/
│   │   ├── Controllers/
│   │   │   ├── GroupsController.cs   (существующий)
│   │   │   └── StudentsController.cs (новый)
│   │   └── DTOs/
│   │       ├── GroupDtos.cs      (существующий)
│   │       └── StudentDtos.cs    (новый)
│   ├── Migrations/
│   │   ├── InitialCreate/       (существующий)
│   │   └── AddStudents/          (новый)
│   └── Api.Tests/
│       ├── GroupsControllerTests.cs    (существующий)
│       └── StudentsControllerTests.cs   (новый)
├── frontend/
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.js
│       ├── App.vue
│       ├── router/index.js       (изменён)
│       ├── stores/
│       │   ├── groups.js        (существующий)
│       │   └── students.js      (новый)
│       └── views/
│           ├── Dashboard.vue     (существующий)
│           ├── Groups.vue        (изменён)
│           └── GroupDetail.vue   (новый)
└── docs/
    └── README.md                 (изменён)
```

## Проверка

```bash
# Backend тесты
cd backend
dotnet test
# Результат: 23 passed

# Frontend сборка
cd frontend
npm run build
# Результат: build successful
```

## Запуск

```bash
# Backend
cd backend && dotnet run
# API: http://localhost:5000

# Frontend
cd frontend && npm run dev
# UI: http://localhost:5173
```

## Примечание

Предупреждения CS0436 в сборке — известная особенность архитектуры multi-project solution с domain-проектом. Не влияют на работоспособность.
