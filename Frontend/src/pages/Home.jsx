import Carousel from '../components/Home/Carousel'
import Cards from '../components/layout/Cards'
import YouTubePromo from '../components/Home/YouTubePromo'
import BentoDashboard from '../components/layout/BentoDashboard'
import BatchEnrollment from '../components/layout/BatchEnrollment'
import GeoTestimonials from '../components/layout/GeoTestimonials'
import LeadMagnet from '../components/layout/LeadMagnet'
import ParentsCorner from '../components/layout/ParentsCorner'
import UdemyCourseCard from '../components/layout/UdemyCourseCard'
import CourseraCourseCard from '../components/layout/CourseraCourseCard'
import NewCardSection from '../components/layout/NewCardSection'

const Home = () => {
  return (
    <main className="flex flex-col gap-2 md:gap-4 pb-6 overflow-hidden">
      <section>
        <Carousel/>
      </section>
      <section>
        <NewCardSection/>
      </section>
     
      <section>
        <Cards/>
      </section>
      <section>
        <LeadMagnet/>
      </section>
      {/* <section>
        <ParentsCorner/>
      </section> */}
      <section>
        <BatchEnrollment/>
      </section>
      <section>
        <GeoTestimonials/>
      </section>
      <section className="container mx-auto px-4 max-w-7xl">
        <YouTubePromo/>
      </section>
    </main>
  )
}

export default Home
