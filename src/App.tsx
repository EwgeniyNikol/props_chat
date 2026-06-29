import MessageHistory from './components/MessageHistory';

const messages = [{
  id: 'chat-5-1090',
  from: { name: 'Ольга' },
  type: 'response' as const,
  time: '10:10',
  text: 'Привет, Виктор. Как дела? Как идёт работа над проектом?'
}, {
  id: 'chat-5-1091',
  from: { name: 'Виктор' },
  type: 'message' as const,
  time: '10:12',
  text: 'Давай сегодня созвонимся. Проект практически готов, и у меня есть что показать.'
}, {
  id: 'chat-5-1092',
  from: { name: 'Ольга' },
  type: 'response' as const,
  time: '10:14',
  text: 'Не уверена, что сегодня получится. Всё ещё в офисе. Давай уточню через час.'
}, {
  id: 'chat-5-1093',
  from: { name: 'Виктор' },
  type: 'message' as const,
  time: '10:20',
  text: 'Нет, всё прошло гладко. Очень хочу показать всё команде.'
}, {
  id: 'chat-5-1094',
  from: { name: 'Виктор' },
  type: 'typing' as const,
  time: '10:31'
}];

const App = () => {
  return (
    <div className="chat-container">
      <MessageHistory list={messages} />
    </div>
  );
};

export default App;