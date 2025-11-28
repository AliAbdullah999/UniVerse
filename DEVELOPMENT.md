# UniVerse — Development Notes

This document contains implementation-focused guidance for contributors and maintainers. It complements the main `README.md` by documenting API contracts, UI patterns, and common pitfalls.

## Bulk grade submission contract

Request example (AddGradesDTO):

```json
{
  "courseId": 12,
  "semesterId": 3,
  "grades": { "0001": 15.0, "0002": 18.0 }
}
```

Response example (GradeSubmissionResultDTO):

```json
{
  "status": "partial",
  "gradeViewDTOS": [
    { "studentId": "0001", "courseName": "X", "semesterName": "22_Summer", "grade": 15.0 }
  ],
  "notFoundStudentIds": ["0003"],
  "validationErrors": { "0004": "Grade out of range" }
}
```

### Recommendations
- Validate `courseId`, `semesterId`, and ensure `grades` is non-empty.
- Enforce numeric grade ranges (0–20) and student ID format.
- Prefer partial success responses with details rather than failing the whole request.
- Consider idempotency keys if clients may retry the same submission.

## Modal & navigation pattern

A modal is an overlay dialog used to display information or collect user input.

Problems can occur when calling `navigate()` immediately from inside a modal because the modal/backdrop may intercept events or the router context might not process the change while the modal is open.

Recommended pattern:

```js
// after submit
setShowModal(false);        // close UI modal
setShouldNavigate(true);   // flag to navigate

useEffect(() => {
  if (shouldNavigate) {
    navigate('/courses');
    setShouldNavigate(false);
  }
}, [shouldNavigate]);
```

This ensures the modal close is applied before the router navigates.

## Rendering nested `gradesMap`

Backend sends `gradesMap` as `{ courseName: { semesterName: grade } }`.

Render it safely in React:

```jsx
{student.gradesMap && Object.keys(student.gradesMap).length > 0 && (
  Object.entries(student.gradesMap).map(([course, semestersObj]) =>
    Object.entries(semestersObj || {}).map(([semester, grade]) => (
      <tr key={`${course}|${semester}`}>
        <td>{course}</td>
        <td>{semester}</td>
        <td>{grade}</td>
      </tr>
    ))
  )
)}
```

Add guards and type checks when the backend shape may vary.

