## Summary

Добавлена функциональность управления студентами в группах: просмотр, создание, редактирование и удаление студентов.

## Changes

### Backend
- **Новая модель** `Student` — Id, FirstName, LastName, Email (nullable), GroupId
- **StudentsController** — CRUD API для студентов
- **StudentDtos** — DTOs для запросов/ответов
- **Миграция** `AddStudents` — таблица students с FK к groups
- **13 unit тестов** для StudentsController

### Frontend
- **GroupDetail.vue** — страница просмотра студентов группы
- **students.js** — Pinia store для работы со студентами
- **Groups.vue** — добавлена кнопка "Students" для навигации
- **router** — добавлен маршрут `/groups/:id`

## API Endpoints

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/groups/{groupId}/students` | Студенты группы |
| GET | `/api/students/{id}` | Студент по ID |
| POST | `/api/students` | Создать студента |
| PUT | `/api/students/{id}` | Обновить студента |
| DELETE | `/api/students/{id}` | Удалить студента |

## Tests

```
dotnet test
# 23 tests passed (10 GroupsController + 13 StudentsController)
```

## Breaking Changes

Нет.
