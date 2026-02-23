import { Link } from 'react-scroll';
import { navLinks, socials } from '../constants';
import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Navbar = () => {
  const topLineRef = useRef(null);
  const bottomLineRef = useRef(null);
  const iconTl = useRef(null);

  const tl = useRef(null);
  const navRef = useRef(null);

  const linksRef = useRef([]);

  const contactRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [showBurger, setShowBurger] = useState(true);

  // GSAP Animation
  useGSAP(() => {
    // Menu Panel Animation
    // set() : 초기 상태 설정
    gsap.set(navRef.current, { xPercent: 100 });
    gsap.set([linksRef.current, contactRef.current], { autoAlpha: 0, x: -20 }); // autoAlpha:0 -> Opacity:0

    tl.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, { xPercent: 0, duration: 1, ease: 'power3.out' })
      .to(
        linksRef.current,
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power2.out',
        },
        '<',
      )
      .to(
        contactRef.current,
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        '<+0.3', // 진행 효과가 0.3초 뒤에 나타남 (디폴트보다는 빨리 실행)
      );

    // Hamburger Icon Animation
    iconTl.current = gsap
      .timeline({ paused: true }) // 멈춰있다가 play()가 실행되면 실행
      .to(topLineRef.current, {
        rotate: 45,
        y: 3.3,
        duration: 0.3,
        ease: 'power2.inOut',
      })
      .to(
        bottomLineRef.current,
        { rotate: -45, y: -3.3, duration: 0.3, ease: 'power2.inOut' },
        '<', // '<': 이전 애니메이션과 동시에 시작 // 시간차를 주고 싶다면 '<+0.1' 처럼 사용
      );
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    // console.log(lastScrollY);
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // console.log(currentScrollY);

      setShowBurger(currentScrollY <= lastScrollY || currentScrollY < 10);

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true }); // 스크롤 이벤트 부드럽게

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  //  1. 메뉴 닫힘 -> 열림
  //  2. 클릭 시점 -> false
  //  3. 실행 -> play()
  //  4. 상태 변경 -> true
  const toggleMenu = () => {
    if (isOpen) {
      iconTl.current.reverse(); // 애니메이션 원상복구
      tl.current.reverse();
    } else {
      iconTl.current.play(); // 애니메이션이 시작
      tl.current.play();
    }
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav
        className="fixed z-50 flex flex-col justify-between w-full h-full px-10 uppercase bg-black text-white/80 py-28 gap-y-10 md:w-1/2 md:left-1/2"
        ref={navRef}
      >
        <div className="flex flex-col text-5xl gap-y-2 md:text-6xl lg:text-8xl">
          {navLinks.map((section, index) => (
            <div
              className=""
              key={index}
              ref={(el) => (linksRef.current[index] = el)}
            >
              <Link
                className="transition-all duration-300 cursor-pointer hover:text-white"
                smooth
                offset={0}
                duration={1500}
                to={`${section}`}
              >
                {section}
              </Link>
            </div>
          ))}
        </div>
        <div
          className="flex flex-col flex-wrap justify-between gap-8 md:flex-row"
          ref={contactRef}
        >
          <div className="font-light">
            <p className="tracking-wider text-white/50">E-mail</p>
            <p className="text-xl tracking-widest lowercase text-pretty">
              youminsu0523@gmail.com
            </p>
          </div>
          <div className="font-light">
            <p className="tracking-wider text-white/50">Social Media</p>
            <div className="flex flex-col flex-wrap md:flex-row gap-x-2">
              {socials.map((social, index) => (
                <a
                  href={social.href}
                  className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
                  key={index}
                >
                  {'[ '} {social.name} {' ]'}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <div
        className="fixed z-50 flex flex-col items-center justify-center gap-1 transition-all duration-300 bg-black rounded-full cursor-pointer w-14 h-14 md:w-20 md:h-20 top-4 right-10"
        style={
          showBurger
            ? { clipPath: 'circle(50% at 50% 50%)' }
            : { clipPath: 'circle(0% at 50% 50%)' }
        }
        onClick={toggleMenu}
      >
        <span
          className="block w-8 h-0.5 bg-white rounded-full origin-center"
          ref={topLineRef}
        ></span>
        <span
          className="block w-8 h-0.5 bg-white rounded-full origin-center"
          ref={bottomLineRef}
        ></span>
      </div>
    </>
  );
};

export default Navbar;
