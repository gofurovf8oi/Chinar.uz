import Navbar from "./Navbar/Navbar";
import Panel from "./Panel/Panel";
import Aside from "./Aside/Aside";
import Sidebar from "./Sidaber/Sidaber"; // nomini to‘g‘ri yozdim
import Section from "./Section/Section";
import Box from "./Box/Box";

function Home() {
  return (
    <div>
      <Navbar />
      <Panel />
      <Aside />
      <Sidebar />
      <Section />
      <Box />
    </div>
  );
}

export default Home;
