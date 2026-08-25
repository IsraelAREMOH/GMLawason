import { courses } from "../constants";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const Service_courseSection = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Courses"
          heading="What we offer"
          body="Practical, creative training built for modern storytellers. Learn from professionals, gain hands-on experience, and level up your craft in a space that inspires growth."
          className="mx-auto"
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-paper/10">
          {courses.map((course, index) => (
            <Reveal key={course.title} delay={index * 0.08} className="bg-ink">
              <div className="group h-full flex flex-col">
                <div className="overflow-hidden h-64">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl text-paper mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-paper/60 leading-relaxed flex-1">
                    {course.description}
                  </p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex text-sm text-ember border-b border-ember/40 w-fit hover:border-ember transition-colors"
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-28 text-center">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Process"
            heading="How it works"
            className="mx-auto"
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              "Choose your course",
              "Attend on-site",
              "Build real projects",
              "Earn certificate",
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center gap-4"
              >
                <span className="font-display text-2xl text-ember">
                  0{i + 1}
                </span>
                <p className="text-sm text-paper/70">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Service_courseSection;
