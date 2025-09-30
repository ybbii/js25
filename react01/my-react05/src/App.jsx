import Body from './component/Body';
import Counter from './component/Counter';
import Timer from './component/Timer';
import UserList from './component/UserList';
import ResizeListener from './component/ResizeListener';
import ResponsiveComponent from './component/ResponsiveComponent';

function App() {
  return (
    <>
      <ResponsiveComponent />
      <Body />
      <Counter />
      <Timer />
      <UserList />
      <ResizeListener />
    </>
  );
}

export default App;
