export default function App() {
  const user = { firstName: "John", lastName: "Doe", age: 33 };

  return (
    <div style={{ padding: 24, fontSize: 20, lineHeight: 1.6 }}>
      <div>Имя: <b>{user.firstName}</b></div>
      <div>Фамилия: <b>{user.lastName}</b></div>
      <div>Возраст: <b>{user.age}</b></div>
    </div>
  );
}
