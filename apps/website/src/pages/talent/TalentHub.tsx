import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import InternshipApplicationModal from '../../components/InternshipApplicationModal';
import fallbackProfile from '../../assets/images/person.jpg';
import { fallbackCourses, fallbackCourseImage, fallbackReviews } from '../../data/talent';
import { sliderBreakpoints, sliderAutoplay } from '../../util/sliderConfig';
import { getImageUrl } from '../../util/imageConfig';
import apiConfig from '../../util/apiConfig';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph } from '../../util/useSeo';
import '../home/home-modern.css';

const TalentHub = () => {
  const [isInternshipModalOpen, setIsInternshipModalOpen] = useState(false);
  const [cmsReviews, setCmsReviews] = useState<any[]>([]);
  const [cmsGallery, setCmsGallery] = useState<any[]>([]);
  const [cmsCourses, setCmsCourses] = useState<any[]>([]);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; caption: string } | null>(null);
  const reviewSwiperRef = useRef<any>(null);
  const gallerySwiperRef = useRef<any>(null);

  useSeo({
    title: 'Talent Solutions & Internships | FosterAI Technologies',
    description:
      'Internship programs, corporate training, campus partnerships, and placement support from FosterAI Technologies — building career-ready technical talent through live projects and mentorship.',
    path: '/talent',
    jsonLd: buildJsonLdGraph([buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Talent Solutions', path: '/talent' }])]),
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    const loadData = async () => {
      try {
        const [reviewsRes, galleryRes, coursesRes] = await Promise.allSettled([
          fetch(`${apiConfig.apiBaseUrl}/cms/reviews`),
          fetch(`${apiConfig.apiBaseUrl}/cms/gallery`),
          fetch(`${apiConfig.apiBaseUrl}/courses`),
        ]);
        if (reviewsRes.status === 'fulfilled' && reviewsRes.value.ok) {
          const data = await reviewsRes.value.json();
          setCmsReviews(data.items || []);
        }
        if (galleryRes.status === 'fulfilled' && galleryRes.value.ok) {
          const data = await galleryRes.value.json();
          setCmsGallery(data.items || []);
        }
        if (coursesRes.status === 'fulfilled' && coursesRes.value.ok) {
          const data = await coursesRes.value.json();
          setCmsCourses(data.courses || []);
        }
      } catch (error) {
        console.error('Talent page data load failed:', error);
      }
    };
    loadData();
  }, []);

  const reviews = useMemo(() => {
    const mapped = cmsReviews.map((item) => ({
      text: item.description || '',
      college: item.subtitle || 'College',
      domain: item.category || 'Internship',
      student: item.title || 'Student',
      image: item.image ? getImageUrl(item.image) : '',
    }));
    return mapped.length ? mapped : fallbackReviews;
  }, [cmsReviews]);

  const courses = useMemo(() => {
    const mapped = cmsCourses
      .filter((course: any) => course.course_status !== false)
      .map((course: any) => {
        const startDate = course.course_start_date ? new Date(course.course_start_date) : null;
        return {
          id: course._id,
          title: course.course_name || 'Program',
          desc: course.course_description || '',
          image: course.course_image ? getImageUrl(course.course_image) : fallbackCourseImage,
          durationLabel: course.course_duration ? `${course.course_duration} weeks` : '',
          technologies: String(course.course_category || '')
            .split(',')
            .map((tag: string) => tag.trim())
            .filter(Boolean),
          price: course.course_price ? Number(course.course_price) : null,
          startDateLabel: startDate
            ? startDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
            : null,
          startDateValue: startDate ? startDate.getTime() : Number.MAX_SAFE_INTEGER,
        };
      });
    return mapped.length ? mapped : fallbackCourses;
  }, [cmsCourses]);

  const upcomingCourses = useMemo(() => {
    return [...courses].sort((a, b) => a.startDateValue - b.startDateValue).slice(0, 3);
  }, [courses]);

  const galleryItems = useMemo(() => {
    return cmsGallery.map((item) => ({
      id: item._id,
      title: item.title || 'Community Event',
      caption: item.description || '',
      label: item.subtitle || 'Internship Community',
      category: item.category || 'Internship Batches',
      image: item.image ? getImageUrl(item.image) : '',
    }));
  }, [cmsGallery]);

  return (
    <div className="ai-page min-h-screen">
      <div className="ai-noise" />
      <div className="ai-grid" />
      <Navbar />

      <section className="section-anchor relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-8 sm:pt-20">
        <p className="section-kicker">Talent Solutions</p>
        <h1 className="section-title mt-3 max-w-3xl">
          Internships, corporate training, and career-ready technical talent
        </h1>
        <p className="section-subtitle mt-4 max-w-3xl">
          Alongside our enterprise delivery work, FosterAI runs structured internship and training programs —
          building the next generation of engineers through live projects, mentorship, and industry-aligned
          curriculum. This is also where our corporate and campus training partnerships live.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={() => setIsInternshipModalOpen(true)} className="ai-btn-primary">
            Apply for an Internship <FaArrowRight className="ml-2 inline" />
          </button>
          <Link to="/#contact" className="ai-btn-secondary">Corporate Training Enquiry</Link>
        </div>
      </section>

      <main id="main-content" className="space-y-16 px-4 py-14 sm:space-y-20 sm:px-8 sm:py-16">
        <section className="section-anchor mx-auto max-w-7xl">
          <div className="batch-shell">
            <div className="batch-header">
              <div>
                <p className="section-kicker">Upcoming Batches</p>
                <h2 className="section-title mt-3">Join the Next Live Cohort</h2>
                <p className="section-subtitle mt-3 max-w-3xl">
                  Pick a focused learning track, work with mentors, and build portfolio-ready projects with a clear
                  weekly rhythm.
                </p>
              </div>
              <button type="button" onClick={() => setIsInternshipModalOpen(true)} className="ai-btn-primary batch-header-btn">
                Reserve Seat <FaArrowRight className="ml-2 inline" />
              </button>
            </div>
            <div className="batch-grid">
              {upcomingCourses.map((course, index) => (
                <article key={course.id} className="batch-card">
                  <img src={course.image} alt="" loading="lazy" decoding="async" className="batch-card-image" />
                  <div className="batch-card-index">{String(index + 1).padStart(2, '0')}</div>
                  <p className="batch-type">{course.technologies[0] || 'Live Program'}</p>
                  <h3>{course.title}</h3>
                  <div className="batch-meta">
                    {course.startDateLabel ? <span>Starts {course.startDateLabel}</span> : null}
                    {course.durationLabel ? <span>{course.durationLabel}</span> : null}
                    {course.price ? <span>₹{course.price.toLocaleString('en-IN')} stipend</span> : null}
                  </div>
                  <button type="button" onClick={() => setIsInternshipModalOpen(true)} className="batch-card-action">
                    Apply Now <FaArrowRight />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-anchor mx-auto max-w-7xl">
          <div className="courses-heading">
            <div>
              <p className="section-kicker">Course Tracks</p>
              <h2 className="section-title mt-3">Programs Built Around Real Delivery</h2>
              <p className="section-subtitle mt-3 max-w-3xl">
                Industry-focused learning tracks designed to help students become production-ready developers and
                engineers through live projects, mentorship, and practical execution.
              </p>
            </div>
            <div className="course-summary-card">
              <span>Outcome</span>
              <strong>Portfolio, certificate, interview prep, and mentor-reviewed project work.</strong>
            </div>
          </div>
          <div className="course-grid">
            {courses.map((course) => (
              <article key={course.id} className="course-card">
                <img src={course.image} alt="" loading="lazy" decoding="async" className="course-card-image" />
                <div className="course-card-top">
                  <span className="course-accent">{course.technologies[0] || 'Program'}</span>
                  {course.durationLabel ? <span className="course-duration">{course.durationLabel}</span> : null}
                </div>
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
                <div className="course-meta-row">
                  {course.startDateLabel ? <span>Starts {course.startDateLabel}</span> : null}
                  {course.price ? <span>₹{course.price.toLocaleString('en-IN')} stipend</span> : null}
                </div>
                <div className="course-feature-list">
                  {course.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <button type="button" onClick={() => setIsInternshipModalOpen(true)} className="course-action">
                  Explore Program <FaArrowRight />
                </button>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-slate-900">Training vs Internship</h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <article className="ai-glass p-6">
                <h3 className="text-lg font-semibold text-slate-900">Training Program</h3>
                <p className="mt-1 text-sm text-slate-500">4–6 Month Learning Track</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Designed for beginners who want to build strong fundamentals in their chosen technology domain
                  through structured mentorship and guided learning.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Beginner-Friendly', 'Structured Curriculum', 'Mentor Support', 'Practice Assignments', 'Project-Based Learning'].map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">{item}</span>
                  ))}
                </div>
              </article>
              <article className="ai-glass p-6">
                <h3 className="text-lg font-semibold text-slate-900">Internship Program</h3>
                <p className="mt-1 text-sm text-slate-500">2–3 Month Industry Internship</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Designed for students and developers with prior knowledge who want to work on live projects and
                  gain real-world engineering experience.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Live Project Exposure', 'Team Collaboration', 'Code Reviews', 'Industry Workflows', 'Internship Certification'].map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">{item}</span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section-anchor section-divider mx-auto max-w-7xl">
          <h2 className="section-title">Student Success Stories</h2>
          <p className="section-subtitle mt-3 max-w-3xl">
            Experiences shared by students and interns who worked on real-world projects and mentorship programs.
          </p>
          <div className="mt-6">
            <div className="mb-4 flex items-center justify-end gap-2">
              <button type="button" className="slider-nav-btn" aria-label="Previous reviews" onClick={() => reviewSwiperRef.current?.slidePrev()}>
                <FaChevronLeft />
              </button>
              <button type="button" className="slider-nav-btn" aria-label="Next reviews" onClick={() => reviewSwiperRef.current?.slideNext()}>
                <FaChevronRight />
              </button>
            </div>
            <Swiper
              modules={[Autoplay, Pagination]}
              onSwiper={(swiper) => { reviewSwiperRef.current = swiper; }}
              autoplay={sliderAutoplay}
              loop
              speed={900}
              spaceBetween={24}
              slidesPerView={1}
              allowTouchMove
              grabCursor
              watchOverflow
              pagination={{ clickable: true }}
              className="custom-scrollbar py-4"
              breakpoints={sliderBreakpoints}
            >
              {reviews.map((review, index) => (
                <SwiperSlide key={`${review.student}-${index}`} className="!h-auto">
                  <article className="ai-glass ai-hover flex h-full min-h-[248px] flex-col overflow-hidden rounded-2xl p-5">
                    <div className="flex items-center gap-3">
                      <img src={review.image || fallbackProfile} alt={review.student} loading="lazy" decoding="async" className="h-14 w-14 rounded-full object-cover ring-2 ring-slate-200" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{review.student}</p>
                        <p className="text-xs text-slate-500">{review.college}</p>
                        <p className="text-xs text-[var(--it-blue-dark)]">{review.domain}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} className="text-xs" />)}
                    </div>
                    <p className="mt-3 min-h-[7rem] line-clamp-4 text-sm leading-7 text-slate-600">{review.text}</p>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {galleryItems.length ? (
            <div className="mt-10">
              <h2 className="section-title">Internship Community</h2>
              <p className="section-subtitle mt-3 max-w-3xl">
                Workshops, mentorship sessions, project reviews, and internship moments from the FosterAI ecosystem.
              </p>
              <div className="mt-8">
                <div className="mb-4 flex items-center justify-end gap-2">
                  <button type="button" className="slider-nav-btn" aria-label="Previous community" onClick={() => gallerySwiperRef.current?.slidePrev()}>
                    <FaChevronLeft />
                  </button>
                  <button type="button" className="slider-nav-btn" aria-label="Next community" onClick={() => gallerySwiperRef.current?.slideNext()}>
                    <FaChevronRight />
                  </button>
                </div>
                <Swiper
                  modules={[Autoplay, Pagination]}
                  onSwiper={(swiper) => { gallerySwiperRef.current = swiper; }}
                  autoplay={sliderAutoplay}
                  loop
                  speed={900}
                  spaceBetween={24}
                  slidesPerView={1}
                  allowTouchMove
                  grabCursor
                  watchOverflow
                  pagination={{ clickable: true }}
                  className="custom-scrollbar py-4"
                  breakpoints={sliderBreakpoints}
                >
                  {galleryItems.map((item) => (
                    <SwiperSlide key={item.id} className="!h-auto">
                      <article className="community-card mb-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                        <button type="button" className="w-full text-left" onClick={() => setLightboxImage({ src: item.image, title: item.title, caption: item.caption })}>
                          {item.image ? (
                            <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="community-card-image w-full object-cover transition duration-300 hover:scale-105" />
                          ) : (
                            <div className="community-card-image flex items-center justify-center bg-slate-100 text-xs text-slate-400">Community Image</div>
                          )}
                          <div className="p-4">
                            <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                            <p className="mt-1 text-xs text-slate-500">{item.caption || item.label}</p>
                            <span className="mt-2 inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-[var(--it-blue-dark)]">{item.category}</span>
                          </div>
                        </button>
                      </article>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          ) : null}
        </section>

        <section className="section-anchor section-divider mx-auto max-w-7xl">
          <div className="ai-cta p-8 sm:p-12">
            <p className="cta-kicker">Corporate & Campus Training</p>
            <h2 className="section-title">Looking to train your team or partner with your college?</h2>
            <p className="mt-4 max-w-3xl text-slate-300">
              We run corporate upskilling programs and campus training partnerships alongside our internship
              cohorts — reach out to design a track for your organization.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/#contact" className="ai-btn-primary">
                Talk to Us <FaArrowRight className="ml-2 inline" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <InternshipApplicationModal isOpen={isInternshipModalOpen} onClose={() => setIsInternshipModalOpen(false)} />
      {lightboxImage ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4" onClick={() => setLightboxImage(null)}>
          <div className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white" onClick={(e) => e.stopPropagation()}>
            {lightboxImage.src ? <img src={lightboxImage.src} alt={lightboxImage.title} className="max-h-[75vh] w-full object-contain" /> : null}
            <div className="p-4">
              <p className="text-lg font-semibold text-slate-900">{lightboxImage.title}</p>
              <p className="mt-1 text-sm text-slate-600">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default TalentHub;
