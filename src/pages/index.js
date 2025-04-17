import Slider from '@/components/Slider';
import AboutUs from '@/components/AboutUs';
import Award from '@/components/Award';
import Teacher from '@/components/teacher';
import NewsEvents from '@/components/NewsEvents';
import Notice from '@/components/Notice';

export default function Home() {
  return (
    <div>
      <Slider />
      <AboutUs />
      <Teacher />
      <Notice />
      <Award />
      <NewsEvents />
    </div>
  );
}
