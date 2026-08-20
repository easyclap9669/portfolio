
import React, { useEffect, useRef, useState } from "react";


import {
  Animated,
  Easing,
  Image,
  Linking,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";

/* =====================================================
   THEME
===================================================== */


type Theme = {
  background: string;
  card: string;
  text: string;
  secondary: string;
  border: string;
  accent: string;
  accentText: string;
  muted: string;
};

const lightTheme: Theme = {
  background: "#ffffff",
  card: "#f7f7f7",
  text: "#111111",
  secondary: "#666666",
  border: "#dedede",
  accent: "#111111",
  accentText: "#ffffff",
  muted: "#999999",
};

const darkTheme: Theme = {
  background: "#080808",
  card: "#141414",
  text: "#ffffff",
  secondary: "#a5a5a5",
  border: "#292929",
  accent: "#ffffff",
  accentText: "#000000",
  muted: "#777777",
};

/* =====================================================
   DATA
===================================================== */

const skills = [
  "React Native",
  "React",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "Vue.js",
  "Tailwind CSS",
  "PHP",
  "MySQL",
  "Firebase",
  "Git & GitHub",
];

const projects = [
  {
    title: "WeatherBreak",
    description:
      "A modern weather application providing live weather information and forecasts through a clean interface.",
    technologies: ["React", "API", "JavaScript"],
  },
  {
    title: "Currency Exchange",
    description:
      "A currency conversion application with exchange rates, multiple currencies, history, and charts.",
    technologies: ["React", "API", "Chart.js"],
  },
  {
    title: "PDF to JPG Converter",
    description:
      "A browser-based PDF converter that turns PDF pages into high-quality JPG images.",
    technologies: ["Vue 3", "Vite", "PDF.js"],
  },
  {
    title: "E-Commerce Shop",
    description:
      "A modern shopping interface featuring products, categories, wishlist, cart, and checkout.",
    technologies: ["Vue 3", "JavaScript", "CSS"],
  },
];

const navItems = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
];

/* =====================================================
   APP
===================================================== */

export default function App() {
  const systemScheme = useColorScheme();
  const { width } = useWindowDimensions();

  const [darkMode, setDarkMode] = useState(systemScheme === "dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const theme = darkMode ? darkTheme : lightTheme;

  const large = width >= 800;

  const scrollRef = useRef<ScrollView>(null);

  const sectionPositions = useRef<Record<string, number>>({});

  /* ===================================================
     THEME ANIMATION
  =================================================== */
 useEffect(() => {
    if (Platform.OS === "web") {
      document.title = "OEUN VICHHEKA";
    }
  }, []);
  const themeAnimation = useRef(
    new Animated.Value(darkMode ? 1 : 0)
  ).current;

  const toggleTheme = () => {
    const nextValue = darkMode ? 0 : 1;

    Animated.timing(themeAnimation, {
      toValue: nextValue,
      duration: 500,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    }).start();

    setDarkMode((previous) => !previous);
  };

  /* ===================================================
     HERO ANIMATION
  =================================================== */

  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroTranslate = useRef(new Animated.Value(45)).current;
  const heroScale = useRef(new Animated.Value(0.96)).current;

  const visualScale = useRef(new Animated.Value(0.82)).current;
  const visualOpacity = useRef(new Animated.Value(0)).current;

  /* ===================================================
     PROFILE ANIMATION
  =================================================== */

  const profileFloat = useRef(new Animated.Value(0)).current;
  const profileRotate = useRef(new Animated.Value(0)).current;

  /* ===================================================
     STATUS ANIMATION
  =================================================== */

  const statusPulse = useRef(new Animated.Value(1)).current;
  const statusOpacity = useRef(new Animated.Value(1)).current;

  /* ===================================================
     SECTION ANIMATIONS
  =================================================== */

  const aboutAnimation = useRef(new Animated.Value(0)).current;
  const skillsAnimation = useRef(new Animated.Value(0)).current;
  const projectsAnimation = useRef(new Animated.Value(0)).current;
  const educationAnimation = useRef(new Animated.Value(0)).current;
  const contactAnimation = useRef(new Animated.Value(0)).current;

  const revealed = useRef({
    about: false,
    skills: false,
    projects: false,
    education: false,
    contact: false,
  });

  /* ===================================================
     MOBILE MENU ANIMATION
  =================================================== */

  const menuProgress = useRef(new Animated.Value(0)).current;

  const hamburgerTop = useRef(new Animated.Value(0)).current;
  const hamburgerMiddle = useRef(new Animated.Value(0)).current;
  const hamburgerBottom = useRef(new Animated.Value(0)).current;

  const openMobileMenu = () => {
    setMobileMenuOpen(true);

    Animated.parallel([
      Animated.spring(menuProgress, {
        toValue: 1,
        friction: 8,
        tension: 65,
        useNativeDriver: false,
      }),

      Animated.spring(hamburgerTop, {
        toValue: 1,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),

      Animated.spring(hamburgerMiddle, {
        toValue: 1,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),

      Animated.spring(hamburgerBottom, {
        toValue: 1,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeMobileMenu = () => {
    Animated.parallel([
      Animated.timing(menuProgress, {
        toValue: 0,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      Animated.spring(hamburgerTop, {
        toValue: 0,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),

      Animated.spring(hamburgerMiddle, {
        toValue: 0,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),

      Animated.spring(hamburgerBottom, {
        toValue: 0,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setMobileMenuOpen(false);
      }
    });
  };

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  };

  /* ===================================================
     INITIAL ANIMATIONS
  =================================================== */

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 850,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      Animated.timing(heroTranslate, {
        toValue: 0,
        duration: 850,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      Animated.spring(heroScale, {
        toValue: 1,
        friction: 8,
        tension: 45,
        useNativeDriver: true,
      }),

      Animated.spring(visualScale, {
        toValue: 1,
        friction: 7,
        tension: 45,
        useNativeDriver: true,
      }),

      Animated.timing(visualOpacity, {
        toValue: 1,
        duration: 900,
        delay: 180,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    /* Profile floating */

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(profileFloat, {
          toValue: -10,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),

        Animated.timing(profileFloat, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    floatLoop.start();

    /* Profile rotation */

    const rotationLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(profileRotate, {
          toValue: 1,
          duration: 3500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),

        Animated.timing(profileRotate, {
          toValue: 0,
          duration: 3500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    rotationLoop.start();

    /* Status pulse */

    const statusLoop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(statusPulse, {
            toValue: 1.18,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),

          Animated.timing(statusPulse, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),

        Animated.sequence([
          Animated.timing(statusOpacity, {
            toValue: 0.45,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),

          Animated.timing(statusOpacity, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    statusLoop.start();

    return () => {
      floatLoop.stop();
      rotationLoop.stop();
      statusLoop.stop();
    };
  }, []);

  /* ===================================================
     REVEAL SECTION
  =================================================== */

  const revealSection = (
    name: keyof typeof revealed.current,
    animation: Animated.Value
  ) => {
    if (revealed.current[name]) return;

    revealed.current[name] = true;

    Animated.timing(animation, {
      toValue: 1,
      duration: 750,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  /* ===================================================
     SCROLL
  =================================================== */

  const handleScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;

    const screenHeight =
      event.nativeEvent.layoutMeasurement.height;

    const checkSection = (
      name: keyof typeof revealed.current,
      animation: Animated.Value
    ) => {
      const position = sectionPositions.current[name];

      if (
        position !== undefined &&
        scrollY + screenHeight * 0.82 > position
      ) {
        revealSection(name, animation);
      }
    };

    checkSection("about", aboutAnimation);
    checkSection("skills", skillsAnimation);
    checkSection("projects", projectsAnimation);
    checkSection("education", educationAnimation);
    checkSection("contact", contactAnimation);

    /* Active section */

    let currentSection = "home";

    const offsets = [
      { name: "about", value: sectionPositions.current.about },
      {
        name: "skills",
        value: sectionPositions.current.skills,
      },
      {
        name: "projects",
        value: sectionPositions.current.projects,
      },
      {
        name: "education",
        value: sectionPositions.current.education,
      },
      {
        name: "contact",
        value: sectionPositions.current.contact,
      },
    ];

    offsets.forEach((item) => {
      if (
        item.value !== undefined &&
        scrollY + 180 >= item.value
      ) {
        currentSection = item.name;
      }
    });

    if (activeSection !== currentSection) {
      setActiveSection(currentSection);
    }
  };

  /* ===================================================
     SECTION POSITION
  =================================================== */

  const saveSectionPosition = (
    name: string,
    y: number
  ) => {
    sectionPositions.current[name] = y;
  };

  /* ===================================================
     NAVIGATION
  =================================================== */

  const scrollToSection = (section: string) => {
    if (section === "home") {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });

      setActiveSection("home");

      if (!large && mobileMenuOpen) {
        closeMobileMenu();
      }

      return;
    }

    const position =
      sectionPositions.current[section];

    if (position !== undefined) {
      scrollRef.current?.scrollTo({
        y: Math.max(position - 15, 0),
        animated: true,
      });

      setActiveSection(section);

      if (!large && mobileMenuOpen) {
        closeMobileMenu();
      }
    }
  };

  /* ===================================================
     LINKS
  =================================================== */

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      // Ignore invalid links.
    }
  };

  /* ===================================================
     STYLES
  =================================================== */

  const styles = createStyles(theme, width);

  const profileRotation =
    profileRotate.interpolate({
      inputRange: [0, 1],
      outputRange: ["-1deg", "1deg"],
    });

  /* ===================================================
     MOBILE MENU TRANSFORM
  =================================================== */

  const menuTranslateY =
    menuProgress.interpolate({
      inputRange: [0, 1],
      outputRange: [-30, 0],
    });

  const menuOpacity =
    menuProgress.interpolate({
      inputRange: [0, 0.3, 1],
      outputRange: [0, 0, 1],
    });

  const menuScale =
    menuProgress.interpolate({
      inputRange: [0, 1],
      outputRange: [0.96, 1],
    });

  /* ===================================================
     HAMBURGER TRANSFORMS
  =================================================== */

  const topRotate =
    hamburgerTop.interpolate({
      inputRange: [0, 1],
      outputRange: ["0deg", "45deg"],
    });

  const topTranslate =
    hamburgerTop.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 7],
    });

  const bottomRotate =
    hamburgerBottom.interpolate({
      inputRange: [0, 1],
      outputRange: ["0deg", "-45deg"],
    });

  const bottomTranslate =
    hamburgerBottom.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -7],
    });

  const middleOpacity =
    hamburgerMiddle.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0],
    });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle={
          darkMode
            ? "light-content"
            : "dark-content"
        }
        backgroundColor={theme.background}
      />

      {/* =================================================
          NAVBAR
      ================================================= */}

      <Animated.View
        style={[
          styles.navbar,
          {
            backgroundColor:
              themeAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  "#ffffff",
                  "#080808",
                ],
              }),

            borderBottomColor:
              themeAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  "#dedede",
                  "#292929",
                ],
              }),
          },
        ]}
      >
        <Pressable
          onPress={() =>
            scrollToSection("home")
          }
          style={({ pressed }) => [
            styles.logoButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.logo}>
            Portfolio
          </Text>
        </Pressable>

        {large ? (
          <View style={styles.desktopNav}>
            {navItems.map((item) => (
              <AnimatedNavButton
                key={item}
                title={item}
                active={
                  activeSection === item
                }
                onPress={() =>
                  scrollToSection(item)
                }
                theme={theme}
              />
            ))}
          </View>
        ) : (
          <View style={styles.mobileControls}>
            <Pressable
              onPress={toggleMobileMenu}
              style={({ pressed }) => [
                styles.menuButton,
                pressed && {
                  opacity: 0.65,
                  transform: [
                    { scale: 0.94 },
                  ],
                },
              ]}
            >
              <View
                style={
                  styles.hamburgerContainer
                }
              >
                <Animated.View
                  style={[
                    styles.hamburgerLine,
                    {
                      transform: [
                        {
                          translateY:
                            topTranslate,
                        },
                        {
                          rotate:
                            topRotate,
                        },
                      ],
                    },
                  ]}
                />

                <Animated.View
                  style={[
                    styles.hamburgerLine,
                    {
                      opacity:
                        middleOpacity,
                    },
                  ]}
                />

                <Animated.View
                  style={[
                    styles.hamburgerLine,
                    {
                      transform: [
                        {
                          translateY:
                            bottomTranslate,
                        },
                        {
                          rotate:
                            bottomRotate,
                        },
                      ],
                    },
                  ]}
                />
              </View>
            </Pressable>
          </View>
        )}

        <Pressable
          onPress={toggleTheme}
          style={({ pressed }) => [
            styles.themeButton,
            pressed && styles.themePressed,
          ]}
        >
          <Animated.Text
            style={[
              styles.themeIcon,
              {
                transform: [
                  {
                    rotate:
                      themeAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [
                          "0deg",
                          "180deg",
                        ],
                      }),
                  },
                  {
                    scale:
                      themeAnimation.interpolate({
                        inputRange: [
                          0,
                          0.5,
                          1,
                        ],
                        outputRange: [
                          1,
                          0.65,
                          1,
                        ],
                      }),
                  },
                ],
              },
            ]}
          >
            {darkMode ? "☀" : "☾"}
          </Animated.Text>
        </Pressable>
      </Animated.View>

      {/* =================================================
          MOBILE MENU
      ================================================= */}

      {!large && mobileMenuOpen && (
        <Animated.View
          style={[
            styles.mobileMenuOverlay,
            {
              opacity: menuOpacity,
              backgroundColor:
                theme.background,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.mobileMenu,
              {
                opacity: menuOpacity,
                transform: [
                  {
                    translateY:
                      menuTranslateY,
                  },
                  {
                    scale: menuScale,
                  },
                ],
              },
            ]}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              bounces
              contentContainerStyle={
                styles.mobileMenuContent
              }
            >
              <Text
                style={
                  styles.mobileMenuLabel
                }
              >
                NAVIGATION
              </Text>

              {navItems.map(
                (item, index) => (
                  <MobileNavItem
                    key={item}
                    title={item}
                    index={index}
                    active={
                      activeSection === item
                    }
                    theme={theme}
                    onPress={() =>
                      scrollToSection(
                        item
                      )
                    }
                  />
                )
              )}

              <View
                style={[
                  styles.mobileMenuDivider,
                  {
                    backgroundColor:
                      theme.border,
                  },
                ]}
              />

              <Text
                style={
                  styles.mobileMenuHint
                }
              >
                Scroll the menu to explore
                all sections
              </Text>
            </ScrollView>
          </Animated.View>
        </Animated.View>
      )}

      {/* =================================================
          CONTENT
      ================================================= */}

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        scrollEnabled={!mobileMenuOpen}
        decelerationRate="fast"
        contentContainerStyle={
          styles.scrollContent
        }
      >
        {/* =================================================
            HOME
        ================================================= */}

        <View style={styles.section}>
          <Animated.View
            style={[
              styles.heroContent,
              {
                opacity: heroOpacity,
                transform: [
                  {
                    translateY:
                      heroTranslate,
                  },
                  {
                    scale: heroScale,
                  },
                ],
              },
            ]}
          >
            <Text style={styles.smallLabel}>
              HELLO, I'M
            </Text>

            <Text style={styles.heroName}>
              Oeun Vichheka
            </Text>

            <Text style={styles.heroTitle}>
              IT Student &{"\n"}
              <Text style={styles.heroAccent}>
                Web Developer
              </Text>
            </Text>

            <Text
              style={
                styles.heroDescription
              }
            >
              I create modern websites,
              mobile applications, and
              digital experiences using
              modern web and mobile
              technologies.
            </Text>

            <View style={styles.buttonRow}>
              <AnimatedButton
                title="View My Work"
                primary
                onPress={() =>
                  scrollToSection(
                    "projects"
                  )
                }
                theme={theme}
              />

              <AnimatedButton
                title="Contact Me"
                onPress={() =>
                  scrollToSection(
                    "contact"
                  )
                }
                theme={theme}
              />
            </View>
          </Animated.View>

          {/* PROFILE */}

          <Animated.View
            style={[
              styles.heroVisual,
              {
                opacity: visualOpacity,
                transform: [
                  {
                    scale: visualScale,
                  },
                  {
                    translateY:
                      profileFloat,
                  },
                  {
                    rotate:
                      profileRotation,
                  },
                ],
              },
            ]}
          >
            <Animated.View
              style={[
                styles.profileCircle,
                {
                  transform: [
                    {
                      scale:
                        visualScale.interpolate(
                          {
                            inputRange: [
                              0.82,
                              1,
                            ],
                            outputRange: [
                              0.95,
                              1,
                            ],
                          }
                        ),
                    },
                  ],
                },
              ]}
            >
              <Image
                source={require("../../assets/images/profile.jpg")}
                style={
                  styles.profileImage
                }
                resizeMode="cover"
              />
            </Animated.View>

            <View
              style={styles.statusCard}
            >
              <Animated.View
                style={[
                  styles.statusDot,
                  {
                    opacity:
                      statusOpacity,
                    transform: [
                      {
                        scale:
                          statusPulse,
                      },
                    ],
                  },
                ]}
              />

              <Text
                style={styles.statusText}
              >
                Available for projects
              </Text>
            </View>
          </Animated.View>
        </View>

        {/* =================================================
            ABOUT
        ================================================= */}

        <View
          style={styles.section}
          onLayout={(event) =>
            saveSectionPosition(
              "about",
              event.nativeEvent.layout.y
            )
          }
        >
          <Reveal
            animation={aboutAnimation}
            style={styles.revealContainer}
          >
            <SectionHeading
              number="01"
              title="About Me"
              theme={theme}
            />

            <View
              style={styles.aboutGrid}
            >
              <AnimatedCard
                theme={theme}
                delay={0}
              >
                <Text
                  style={styles.cardTitle}
                >
                  Who I Am
                </Text>

                <Text
                  style={styles.bodyText}
                >
                  I am an IT student
                  interested in software
                  development, web
                  development, mobile
                  applications, and modern
                  technology.
                </Text>

                <Text
                  style={styles.bodyText}
                >
                  I enjoy turning ideas into
                  useful digital products
                  and continuously improving
                  my development skills.
                </Text>
              </AnimatedCard>

              <AnimatedCard
                theme={theme}
                delay={120}
              >
                <Text
                  style={styles.cardTitle}
                >
                  What I Do
                </Text>

                <InfoRow
                  title="Web Development"
                  description="Modern responsive websites"
                  theme={theme}
                />

                <InfoRow
                  title="Mobile Development"
                  description="React Native applications"
                  theme={theme}
                />

                <InfoRow
                  title="UI Development"
                  description="Clean modern interfaces"
                  theme={theme}
                />
              </AnimatedCard>
            </View>
          </Reveal>
        </View>

        {/* =================================================
            SKILLS
        ================================================= */}

        <View
          style={styles.section}
          onLayout={(event) =>
            saveSectionPosition(
              "skills",
              event.nativeEvent.layout.y
            )
          }
        >
          <Reveal
            animation={skillsAnimation}
            style={styles.revealContainer}
          >
            <SectionHeading
              number="02"
              title="Skills"
              theme={theme}
            />

            <Text
              style={
                styles.sectionDescription
              }
            >
              Technologies and tools I use
              to build digital products.
            </Text>

            <View
              style={styles.skillsGrid}
            >
              {skills.map(
                (skill, index) => (
                  <AnimatedSkill
                    key={skill}
                    skill={skill}
                    index={index}
                    theme={theme}
                  />
                )
              )}
            </View>
          </Reveal>
        </View>

        {/* =================================================
            PROJECTS
        ================================================= */}

        <View
          style={styles.section}
          onLayout={(event) =>
            saveSectionPosition(
              "projects",
              event.nativeEvent.layout.y
            )
          }
        >
          <Reveal
            animation={projectsAnimation}
            style={styles.revealContainer}
          >
            <SectionHeading
              number="03"
              title="Projects"
              theme={theme}
            />

            <Text
              style={
                styles.sectionDescription
              }
            >
              Some projects I have worked
              on.
            </Text>

            <View
              style={styles.projectsGrid}
            >
              {projects.map(
                (project, index) => (
                  <AnimatedProject
                    key={project.title}
                    project={project}
                    index={index}
                    theme={theme}
                  />
                )
              )}
            </View>
          </Reveal>
        </View>

        {/* =================================================
            EDUCATION
        ================================================= */}

        <View
          style={styles.section}
          onLayout={(event) =>
            saveSectionPosition(
              "education",
              event.nativeEvent.layout.y
            )
          }
        >
          <Reveal
            animation={educationAnimation}
            style={styles.revealContainer}
          >
            <SectionHeading
              number="04"
              title="Education"
              theme={theme}
            />

            <AnimatedCard
              theme={theme}
              delay={100}
            >
              <Text
                style={
                  styles.educationYear
                }
              >
                CURRENT
              </Text>

              <Text
                style={
                  styles.educationTitle
                }
              >
                Information Technology
              </Text>

              <Text
                style={
                  styles.educationSchool
                }
              >
                American Intercon School
              </Text>

              <Text
                style={styles.bodyText}
              >
                Studying information
                technology and developing
                practical skills in
                programming, web
                development, databases,
                and software development.
              </Text>
            </AnimatedCard>
          </Reveal>
        </View>

        {/* =================================================
            CONTACT
        ================================================= */}

        <View
          style={styles.section}
          onLayout={(event) =>
            saveSectionPosition(
              "contact",
              event.nativeEvent.layout.y
            )
          }
        >
          <Reveal
            animation={contactAnimation}
            style={styles.revealContainer}
          >
            <SectionHeading
              number="05"
              title="Contact"
              theme={theme}
            />

            <Text
              style={styles.contactTitle}
            >
              Let's build something
              together.
            </Text>

            <Text
              style={
                styles.sectionDescription
              }
            >
              Feel free to contact me about
              projects, collaboration, or
              development opportunities.
            </Text>

            <View
              style={styles.contactGrid}
            >
              <ContactButton
                icon="✉"
                title="Email"
                subtitle="Send me an email"
                onPress={() =>
                  openLink(
                    "mailto:your@email.com"
                  )
                }
                theme={theme}
              />

              <ContactButton
                icon="GH"
                title="GitHub"
                subtitle="View my projects"
                onPress={() =>
                  openLink(
                    "https://github.com/"
                  )
                }
                theme={theme}
              />

              <ContactButton
                icon="in"
                title="LinkedIn"
                subtitle="Connect with me"
                onPress={() =>
                  openLink(
                    "https://www.linkedin.com/"
                  )
                }
                theme={theme}
              />

              <ContactButton
                icon="f"
                title="Facebook"
                subtitle="Follow me"
                onPress={() =>
                  openLink(
                    "https://www.facebook.com/"
                  )
                }
                theme={theme}
              />
            </View>
          </Reveal>
        </View>

        {/* =================================================
            FOOTER
        ================================================= */}

        <View
          style={styles.footer}
        >
          <Text
            style={styles.footerLogo}
          >
            OV.
          </Text>

          <Text
            style={styles.footerText}
          >
            © 2026 Oeun Vichheka. All
            rights reserved.
          </Text>

          <Text
            style={styles.footerText}
          >
            Built with React Native +
            Expo
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =====================================================
   REVEAL
===================================================== */

function Reveal({
  animation,
  children,
  style,
}: {
  animation: Animated.Value;
  children: React.ReactNode;
  style?: any;
}) {
  const scale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.97, 1],
  });

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: animation,
          transform: [
            {
              translateY:
                animation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [55, 0],
                }),
            },
            {
              scale,
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/* =====================================================
   ANIMATED BUTTON
===================================================== */

function AnimatedButton({
  title,
  onPress,
  theme,
  primary = false,
}: {
  title: string;
  onPress: () => void;
  theme: Theme;
  primary?: boolean;
}) {
  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const opacity = useRef(
    new Animated.Value(1)
  ).current;

  const shadowOpacity = useRef(
    new Animated.Value(0)
  ).current;

  const pressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.94,
        friction: 7,
        tension: 100,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 0.78,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.timing(shadowOpacity, {
        toValue: 0.18,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const pressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 90,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),

      Animated.timing(shadowOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ scale }],
      }}
    >
      <Pressable
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        style={[
          buttonStyles.button,
          primary
            ? {
                backgroundColor:
                  theme.accent,
              }
            : {
                borderColor:
                  theme.border,
                borderWidth: 1,
                backgroundColor:
                  theme.background,
              },
        ]}
      >
        <Text
          style={[
            buttonStyles.text,
            {
              color: primary
                ? theme.accentText
                : theme.text,
            },
          ]}
        >
          {title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

/* =====================================================
   DESKTOP NAV BUTTON
===================================================== */

function AnimatedNavButton({
  title,
  onPress,
  theme,
  active,
}: {
  title: string;
  onPress: () => void;
  theme: Theme;
  active: boolean;
}) {
  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const opacity = useRef(
    new Animated.Value(1)
  ).current;

  const lineScale = useRef(
    new Animated.Value(active ? 1 : 0)
  ).current;

  const [hovered, setHovered] =
    useState(false);

  useEffect(() => {
    Animated.spring(lineScale, {
      toValue: active || hovered ? 1 : 0,
      friction: 8,
      tension: 100,
      useNativeDriver: true,
    }).start();
  }, [active, hovered]);

  const pressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.9,
        friction: 6,
        tension: 120,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 0.55,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const pressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPressIn={pressIn}
      onPressOut={pressOut}
    >
      <Animated.View
        style={{
          opacity,
          transform: [{ scale }],
        }}
      >
        <Text
          style={{
            color:
              active || hovered
                ? theme.text
                : theme.secondary,
            fontSize: 14,
            fontWeight: "600",
            paddingVertical: 10,
          }}
        >
          {title.charAt(0).toUpperCase() +
            title.slice(1)}
        </Text>

        <Animated.View
          style={{
            height: 2,
            backgroundColor:
              theme.text,
            borderRadius: 2,
            transform: [
              {
                scaleX: lineScale,
              },
            ],
          }}
        />
      </Animated.View>
    </Pressable>
  );
}

/* =====================================================
   MOBILE NAV ITEM
===================================================== */

function MobileNavItem({
  title,
  index,
  active,
  theme,
  onPress,
}: {
  title: string;
  index: number;
  active: boolean;
  theme: Theme;
  onPress: () => void;
}) {
  const scale = useRef(
    new Animated.Value(0.92)
  ).current;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const translateX = useRef(
    new Animated.Value(25)
  ).current;

  const pressScale = useRef(
    new Animated.Value(1)
  ).current;

  const [hovered, setHovered] =
    useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(
            Easing.cubic
          ),
          useNativeDriver: true,
        }),

        Animated.spring(scale, {
          toValue: 1,
          friction: 7,
          tension: 70,
          useNativeDriver: true,
        }),

        Animated.timing(translateX, {
          toValue: 0,
          duration: 450,
          easing: Easing.out(
            Easing.cubic
          ),
          useNativeDriver: true,
        }),
      ]).start();
    }, index * 60);

    return () => clearTimeout(timer);
  }, []);

  const pressIn = () => {
    Animated.spring(pressScale, {
      toValue: 0.96,
      friction: 7,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(pressScale, {
      toValue: 1,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={{
        opacity,
        transform: [
          { translateX },
          { scale },
        ],
      }}
    >
      <Pressable
        onPress={onPress}
        onHoverIn={() =>
          setHovered(true)
        }
        onHoverOut={() =>
          setHovered(false)
        }
        onPressIn={pressIn}
        onPressOut={pressOut}
      >
        <Animated.View
          style={[
            mobileNavStyles.item,
            {
              backgroundColor:
                active
                  ? theme.text
                  : hovered
                  ? theme.card
                  : "transparent",

              borderColor:
                active
                  ? theme.text
                  : theme.border,

              transform: [
                {
                  scale: pressScale,
                },
              ],
            },
          ]}
        >
          <Text
            style={[
              mobileNavStyles.number,
              {
                color: active
                  ? theme.background
                  : theme.secondary,
              },
            ]}
          >
            0{index + 1}
          </Text>

          <Text
            style={[
              mobileNavStyles.title,
              {
                color: active
                  ? theme.background
                  : theme.text,
              },
            ]}
          >
            {title.charAt(0).toUpperCase() +
              title.slice(1)}
          </Text>

          <Text
            style={[
              mobileNavStyles.arrow,
              {
                color: active
                  ? theme.background
                  : theme.text,
              },
            ]}
          >
            ↗
          </Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

/* =====================================================
   ANIMATED CARD
===================================================== */

function AnimatedCard({
  children,
  theme,
  delay = 0,
}: {
  children: React.ReactNode;
  theme: Theme;
  delay?: number;
}) {
  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const entranceScale = useRef(
    new Animated.Value(0.97)
  ).current;

  useEffect(() => {
    Animated.spring(entranceScale, {
      toValue: 1,
      delay,
      friction: 8,
      tension: 65,
      useNativeDriver: true,
    }).start();
  }, [delay]);

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.985,
      friction: 7,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPressIn={pressIn}
      onPressOut={pressOut}
    >
      <Animated.View
        style={[
          cardStyles.card,
          {
            backgroundColor:
              theme.card,
            borderColor:
              theme.border,
            transform: [
              {
                scale: Animated.multiply(
                  scale,
                  entranceScale
                ),
              },
            ],
          },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}

/* =====================================================
   ANIMATED SKILL
===================================================== */

function AnimatedSkill({
  skill,
  index,
  theme,
}: {
  skill: string;
  index: number;
  theme: Theme;
}) {
  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const translateY = useRef(
    new Animated.Value(25)
  ).current;

  const scale = useRef(
    new Animated.Value(0.92)
  ).current;

  const pressScale = useRef(
    new Animated.Value(1)
  ).current;

  const [hovered, setHovered] =
    useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        delay: index * 65,
        easing: Easing.out(
          Easing.cubic
        ),
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        delay: index * 65,
        friction: 7,
        tension: 70,
        useNativeDriver: true,
      }),

      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        delay: index * 65,
        easing: Easing.out(
          Easing.cubic
        ),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleHover = (
    value: boolean
  ) => {
    setHovered(value);

    Animated.spring(pressScale, {
      toValue: value ? 1.04 : 1,
      friction: 7,
      tension: 90,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={{
        opacity,
        transform: [
          { translateY },
          { scale },
        ],
      }}
    >
      <Pressable
        onHoverIn={() =>
          handleHover(true)
        }
        onHoverOut={() =>
          handleHover(false)
        }
        onPressIn={() => {
          Animated.spring(
            pressScale,
            {
              toValue: 0.93,
              friction: 7,
              tension: 100,
              useNativeDriver: true,
            }
          ).start();
        }}
        onPressOut={() => {
          Animated.spring(
            pressScale,
            {
              toValue: hovered ? 1.04 : 1,
              friction: 6,
              tension: 80,
              useNativeDriver: true,
            }
          ).start();
        }}
      >
        <Animated.View
          style={[
            skillStyles.item,
            {
              backgroundColor:
                hovered
                  ? theme.text
                  : theme.card,
              borderColor:
                theme.border,
              transform: [
                {
                  scale: pressScale,
                },
              ],
            },
          ]}
        >
          <Text
            style={[
              skillStyles.icon,
              {
                color: hovered
                  ? theme.background
                  : theme.text,
              },
            ]}
          >
            ▹
          </Text>

          <Text
            style={[
              skillStyles.text,
              {
                color: hovered
                  ? theme.background
                  : theme.text,
              },
            ]}
          >
            {skill}
          </Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

/* =====================================================
   ANIMATED PROJECT
===================================================== */

function AnimatedProject({
  project,
  index,
  theme,
}: {
  project: (typeof projects)[number];
  index: number;
  theme: Theme;
}) {
  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const translateY = useRef(
    new Animated.Value(40)
  ).current;

  const scale = useRef(
    new Animated.Value(0.97)
  ).current;

  const pressScale = useRef(
    new Animated.Value(1)
  ).current;

  const [hovered, setHovered] =
    useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 650,
        delay: index * 120,
        easing: Easing.out(
          Easing.cubic
        ),
        useNativeDriver: true,
      }),

      Animated.timing(translateY, {
        toValue: 0,
        duration: 650,
        delay: index * 120,
        easing: Easing.out(
          Easing.cubic
        ),
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        delay: index * 120,
        friction: 8,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [
          { translateY },
          { scale },
        ],
      }}
    >
      <Pressable
        onHoverIn={() => {
          setHovered(true);

          Animated.spring(
            pressScale,
            {
              toValue: 1.025,
              friction: 7,
              tension: 80,
              useNativeDriver: true,
            }
          ).start();
        }}
        onHoverOut={() => {
          setHovered(false);

          Animated.spring(
            pressScale,
            {
              toValue: 1,
              friction: 7,
              tension: 80,
              useNativeDriver: true,
            }
          ).start();
        }}
        onPressIn={() => {
          Animated.spring(
            pressScale,
            {
              toValue: 0.975,
              friction: 7,
              tension: 90,
              useNativeDriver: true,
            }
          ).start();
        }}
        onPressOut={() => {
          Animated.spring(
            pressScale,
            {
              toValue: hovered
                ? 1.025
                : 1,
              friction: 6,
              tension: 80,
              useNativeDriver: true,
            }
          ).start();
        }}
      >
        <Animated.View
          style={[
            projectStyles.card,
            {
              backgroundColor:
                hovered
                  ? theme.background
                  : theme.card,
              borderColor:
                theme.border,
              transform: [
                {
                  scale: pressScale,
                },
              ],
            },
          ]}
        >
          <View
            style={
              projectStyles.top
            }
          >
            <Text
              style={[
                projectStyles.number,
                {
                  color:
                    theme.secondary,
                },
              ]}
            >
              0{index + 1}
            </Text>

            <Text
              style={[
                projectStyles.arrow,
                {
                  color: theme.text,
                },
              ]}
            >
              ↗
            </Text>
          </View>

          <Text
            style={[
              projectStyles.title,
              {
                color: theme.text,
              },
            ]}
          >
            {project.title}
          </Text>

          <Text
            style={[
              projectStyles.description,
              {
                color:
                  theme.secondary,
              },
            ]}
          >
            {project.description}
          </Text>

          <View
            style={
              projectStyles.tags
            }
          >
            {project.technologies.map(
              (technology) => (
                <View
                  key={technology}
                  style={[
                    projectStyles.tag,
                    {
                      borderColor:
                        theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      projectStyles.tagText,
                      {
                        color:
                          theme.secondary,
                      },
                    ]}
                  >
                    {technology}
                  </Text>
                </View>
              )
            )}
          </View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

/* =====================================================
   CONTACT BUTTON
===================================================== */

function ContactButton({
  icon,
  title,
  subtitle,
  onPress,
  theme,
}: {
  icon: string;
  title: string;
  subtitle: string;
  onPress: () => void;
  theme: Theme;
}) {
  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const arrowTranslate = useRef(
    new Animated.Value(0)
  ).current;

  const [hovered, setHovered] =
    useState(false);

  const animateHover = (
    value: boolean
  ) => {
    setHovered(value);

    Animated.parallel([
      Animated.spring(scale, {
        toValue: value ? 1.02 : 1,
        friction: 7,
        tension: 90,
        useNativeDriver: true,
      }),

      Animated.spring(
        arrowTranslate,
        {
          toValue: value ? 6 : 0,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }
      ),
    ]).start();
  };

  const pressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.975,
        friction: 7,
        tension: 100,
        useNativeDriver: true,
      }),

      Animated.spring(
        arrowTranslate,
        {
          toValue: 5,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }
      ),
    ]).start();
  };

  const pressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: hovered ? 1.02 : 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),

      Animated.spring(
        arrowTranslate,
        {
          toValue: hovered ? 6 : 0,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }
      ),
    ]).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() =>
        animateHover(true)
      }
      onHoverOut={() =>
        animateHover(false)
      }
      onPressIn={pressIn}
      onPressOut={pressOut}
    >
      <Animated.View
        style={[
          contactStyles.button,
          {
            backgroundColor:
              hovered
                ? theme.text
                : theme.card,
            borderColor:
              theme.border,
            transform: [{ scale }],
          },
        ]}
      >
        <View
          style={[
            contactStyles.icon,
            {
              backgroundColor:
                hovered
                  ? theme.background
                  : theme.accent,
            },
          ]}
        >
          <Text
            style={[
              contactStyles.iconText,
              {
                color: hovered
                  ? theme.text
                  : theme.accentText,
              },
            ]}
          >
            {icon}
          </Text>
        </View>

        <View
          style={
            contactStyles.textContainer
          }
        >
          <Text
            style={[
              contactStyles.title,
              {
                color: hovered
                  ? theme.background
                  : theme.text,
              },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              contactStyles.subtitle,
              {
                color: hovered
                  ? theme.background
                  : theme.secondary,
              },
            ]}
          >
            {subtitle}
          </Text>
        </View>

        <Animated.Text
          style={[
            contactStyles.arrow,
            {
              color: hovered
                ? theme.background
                : theme.text,
              transform: [
                {
                  translateX:
                    arrowTranslate,
                },
              ],
            },
          ]}
        >
          ↗
        </Animated.Text>
      </Animated.View>
    </Pressable>
  );
}

/* =====================================================
   INFO ROW
===================================================== */

function InfoRow({
  title,
  description,
  theme,
}: {
  title: string;
  description: string;
  theme: Theme;
}) {
  const arrowTranslate = useRef(
    new Animated.Value(0)
  ).current;

  return (
    <Pressable
      onPressIn={() => {
        Animated.spring(
          arrowTranslate,
          {
            toValue: 5,
            friction: 6,
            tension: 100,
            useNativeDriver: true,
          }
        ).start();
      }}
      onPressOut={() => {
        Animated.spring(
          arrowTranslate,
          {
            toValue: 0,
            friction: 6,
            tension: 80,
            useNativeDriver: true,
          }
        ).start();
      }}
    >
      <View
        style={[
          infoStyles.row,
          {
            borderBottomColor:
              theme.border,
          },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={[
              infoStyles.title,
              {
                color: theme.text,
              },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              infoStyles.description,
              {
                color:
                  theme.secondary,
              },
            ]}
          >
            {description}
          </Text>
        </View>

        <Animated.Text
          style={[
            infoStyles.arrow,
            {
              color: theme.text,
              transform: [
                {
                  translateX:
                    arrowTranslate,
                },
              ],
            },
          ]}
        >
          →
        </Animated.Text>
      </View>
    </Pressable>
  );
}

/* =====================================================
   SECTION HEADING
===================================================== */

function SectionHeading({
  number,
  title,
  theme,
}: {
  number: string;
  title: string;
  theme: Theme;
}) {
  const lineScale = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    Animated.timing(lineScale, {
      toValue: 1,
      duration: 650,
      easing: Easing.out(
        Easing.cubic
      ),
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View
      style={
        headingStyles.container
      }
    >
      <Text
        style={[
          headingStyles.number,
          {
            color:
              theme.secondary,
          },
        ]}
      >
        {number}
      </Text>

      <Animated.View
        style={[
          headingStyles.line,
          {
            backgroundColor:
              theme.border,
            transform: [
              {
                scaleX: lineScale,
              },
            ],
          },
        ]}
      />

      <Text
        style={[
          headingStyles.title,
          {
            color: theme.text,
          },
        ]}
      >
        {title}
      </Text>
    </View>
  );
}

/* =====================================================
   MAIN STYLES
===================================================== */

const createStyles = (
  theme: Theme,
  width: number
) => {
  const large = width >= 800;

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor:
        theme.background,
    },

    navbar: {
      height: 72,
      paddingHorizontal:
        large ? 48 : 20,
      flexDirection: "row",
      alignItems: "center",
      borderBottomWidth: 1,
      zIndex: 100,
    },

    logoButton: {
      padding: 6,
      zIndex: 110,
    },

    logo: {
      color: theme.text,
      fontSize: 27,
      fontWeight: "900",
      letterSpacing: -2,
    },

    desktopNav: {
      flexDirection: "row",
      alignItems: "center",
      gap: 25,
      marginLeft: "auto",
      marginRight: 28,
    },

    mobileControls: {
      marginLeft: "auto",
      marginRight: 10,
    },

    menuButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: theme.border,
    },

    hamburgerContainer: {
      width: 20,
      height: 20,
      justifyContent: "center",
    },

    hamburgerLine: {
      width: 20,
      height: 2,
      borderRadius: 2,
      backgroundColor:
        theme.text,
      position: "absolute",
    },

    themeButton: {
      width: 42,
      height: 42,
      borderRadius: 21,
      borderWidth: 1,
      borderColor:
        theme.border,
      alignItems: "center",
      justifyContent:
        "center",
      zIndex: 110,
    },

    themePressed: {
      opacity: 0.65,
      transform: [{ scale: 0.94 }],
    },

    themeIcon: {
      color: theme.text,
      fontSize: 20,
    },

    pressed: {
      opacity: 0.7,
    },

    mobileMenuOverlay: {
      position: "absolute",
      top: 72,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 90,
    },

    mobileMenu: {
      flex: 1,
      paddingHorizontal: 22,
      paddingTop: 28,
    },

    mobileMenuContent: {
      paddingBottom: 45,
    },

    mobileMenuLabel: {
      color: theme.secondary,
      fontSize: 11,
      fontWeight: "900",
      letterSpacing: 3,
      marginBottom: 18,
    },

    mobileMenuDivider: {
      height: 1,
      width: "100%",
      marginTop: 25,
      marginBottom: 18,
    },

    mobileMenuHint: {
      color: theme.secondary,
      fontSize: 12,
      lineHeight: 20,
    },

    scrollContent: {
      paddingBottom: 0,
    },

    section: {
      width: "100%",
      maxWidth: 1200,
      alignSelf: "center",
      paddingHorizontal:
        large ? 48 : 22,
      paddingVertical:
        large ? 105 : 70,
    },

    heroContent: {
      justifyContent: "center",
      minHeight:
        large ? 480 : 430,
    },

    heroVisual: {
      minHeight:
        large ? 400 : 290,
      alignItems: "center",
      justifyContent:
        "center",
    },

    smallLabel: {
      color: theme.secondary,
      fontSize: 12,
      fontWeight: "900",
      letterSpacing: 3,
      marginBottom: 17,
    },

    heroName: {
      color: theme.text,
      fontSize:
        large ? 64 : 43,
      lineHeight:
        large ? 70 : 50,
      fontWeight: "900",
      letterSpacing: -2.5,
      marginBottom: 14,
    },

    heroTitle: {
      color: theme.text,
      fontSize:
        large ? 39 : 29,
      lineHeight:
        large ? 47 : 37,
      fontWeight: "800",
    },

    heroAccent: {
      color: theme.secondary,
    },

    heroDescription: {
      color: theme.secondary,
      fontSize: 16,
      lineHeight: 27,
      maxWidth: 650,
      marginTop: 22,
    },

    buttonRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
      marginTop: 30,
    },

    profileCircle: {
      width:
        large ? 280 : 210,
      height:
        large ? 280 : 210,
      borderRadius:
        large ? 140 : 105,
      backgroundColor:
        theme.card,
      borderWidth: 1,
      borderColor:
        theme.border,
      alignItems: "center",
      justifyContent:
        "center",
      overflow: "hidden",
    },

    profileImage: {
      width: "100%",
      height: "100%",
    },

    statusCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
      marginTop: -18,
      backgroundColor:
        theme.background,
      borderWidth: 1,
      borderColor:
        theme.border,
      borderRadius: 30,
      paddingHorizontal: 17,
      paddingVertical: 11,
    },

    statusDot: {
      width: 9,
      height: 9,
      borderRadius: 5,
      backgroundColor:
        theme.text,
    },

    statusText: {
      color: theme.text,
      fontSize: 12,
      fontWeight: "700",
    },

    revealContainer: {
      width: "100%",
    },

    aboutGrid: {
      gap: 18,
    },

    sectionDescription: {
      color: theme.secondary,
      fontSize: 16,
      lineHeight: 25,
      maxWidth: 700,
      marginBottom: 28,
    },

    bodyText: {
      color: theme.secondary,
      fontSize: 15,
      lineHeight: 25,
      marginBottom: 14,
    },

    cardTitle: {
      color: theme.text,
      fontSize: 22,
      fontWeight: "800",
      marginBottom: 15,
    },

    skillsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
    },

    projectsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 18,
    },

    educationYear: {
      color: theme.secondary,
      fontSize: 12,
      fontWeight: "900",
      letterSpacing: 2,
      marginBottom: 15,
    },

    educationTitle: {
      color: theme.text,
      fontSize:
        large ? 30 : 25,
      fontWeight: "900",
      marginBottom: 8,
    },

    educationSchool: {
      color: theme.secondary,
      fontSize: 16,
      fontWeight: "700",
      marginBottom: 22,
    },

    contactTitle: {
      color: theme.text,
      fontSize:
        large ? 42 : 30,
      lineHeight:
        large ? 50 : 38,
      fontWeight: "900",
      letterSpacing: -1,
      marginBottom: 18,
    },

    contactGrid: {
      gap: 12,
    },

    footer: {
      borderTopWidth: 1,
      borderTopColor:
        theme.border,
      paddingVertical: 35,
      paddingHorizontal:
        large ? 48 : 22,
      alignItems: "center",
      gap: 8,
    },

    footerLogo: {
      color: theme.text,
      fontSize: 25,
      fontWeight: "900",
    },

    footerText: {
      color: theme.secondary,
      fontSize: 12,
      textAlign: "center",
    },
  });
};

/* =====================================================
   BUTTON STYLES
===================================================== */

const buttonStyles =
  StyleSheet.create({
    button: {
      minHeight: 50,
      paddingHorizontal: 24,
      borderRadius: 8,
      justifyContent:
        "center",
      alignItems: "center",
    },

    text: {
      fontSize: 14,
      fontWeight: "800",
    },
  });

/* =====================================================
   CARD STYLES
===================================================== */

const cardStyles =
  StyleSheet.create({
    card: {
      width: "100%",
      borderWidth: 1,
      borderRadius: 14,
      padding: 25,
      marginBottom: 0,
    },
  });

/* =====================================================
   SKILL STYLES
===================================================== */

const skillStyles =
  StyleSheet.create({
    item: {
      width: 150,
      minHeight: 58,
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
      paddingHorizontal: 15,
      borderWidth: 1,
      borderRadius: 9,
    },

    icon: {
      fontSize: 20,
      fontWeight: "900",
    },

    text: {
      flex: 1,
      fontSize: 13,
      fontWeight: "700",
    },
  });

/* =====================================================
   MOBILE NAV STYLES
===================================================== */

const mobileNavStyles =
  StyleSheet.create({
    item: {
      minHeight: 68,
      borderWidth: 1,
      borderRadius: 12,
      marginBottom: 10,
      paddingHorizontal: 17,
      flexDirection: "row",
      alignItems: "center",
    },

    number: {
      width: 35,
      fontSize: 11,
      fontWeight: "900",
    },

    title: {
      flex: 1,
      fontSize: 20,
      fontWeight: "900",
      letterSpacing: -0.5,
    },

    arrow: {
      fontSize: 21,
      fontWeight: "600",
    },
  });

/* =====================================================
   PROJECT STYLES
===================================================== */

const projectStyles =
  StyleSheet.create({
    card: {
      width: "100%",
      borderWidth: 1,
      borderRadius: 14,
      padding: 24,
    },

    top: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      marginBottom: 35,
    },

    number: {
      fontSize: 13,
      fontWeight: "900",
    },

    arrow: {
      fontSize: 22,
    },

    title: {
      fontSize: 24,
      fontWeight: "900",
      marginBottom: 12,
    },

    description: {
      fontSize: 14,
      lineHeight: 23,
      marginBottom: 20,
    },

    tags: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 7,
    },

    tag: {
      borderWidth: 1,
      borderRadius: 20,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },

    tagText: {
      fontSize: 11,
      fontWeight: "700",
    },
  });

/* =====================================================
   INFO STYLES
===================================================== */

const infoStyles =
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent:
        "space-between",
      paddingVertical: 15,
      borderBottomWidth: 1,
    },

    title: {
      fontSize: 15,
      fontWeight: "800",
      marginBottom: 4,
    },

    description: {
      fontSize: 13,
    },

    arrow: {
      fontSize: 20,
      marginLeft: 10,
    },
  });

/* =====================================================
   CONTACT STYLES
===================================================== */

const contactStyles =
  StyleSheet.create({
    button: {
      minHeight: 75,
      borderWidth: 1,
      borderRadius: 12,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
    },

    icon: {
      width: 45,
      height: 45,
      borderRadius: 9,
      alignItems: "center",
      justifyContent:
        "center",
    },

    iconText: {
      fontSize: 16,
      fontWeight: "900",
    },

    textContainer: {
      flex: 1,
      marginLeft: 14,
    },

    title: {
      fontSize: 15,
      fontWeight: "800",
      marginBottom: 3,
    },

    subtitle: {
      fontSize: 12,
    },

    arrow: {
      fontSize: 20,
      marginHorizontal: 6,
    },
  });

/* =====================================================
   HEADING STYLES
===================================================== */

const headingStyles =
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginBottom: 28,
    },

    number: {
      fontSize: 13,
      fontWeight: "900",
    },

    line: {
      height: 1,
      width: 45,
    },

    title: {
      fontSize: 32,
      fontWeight: "900",
      letterSpacing: -1,
    },
  });