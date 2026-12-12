import React from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import { CourseDetailTemplate } from '../../components/courses/CourseDetailTemplate';
import { getCourseBySlug, getRelatedCoursesFor } from '../../data/courses';
import { NotFoundPage } from '../NotFoundPage';

interface CoursePageProps {
  explicitSlug?: string;
}

export const CoursePage: React.FC<CoursePageProps> = ({ explicitSlug }) => {
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const context = (useOutletContext() as {
    handleOpenDemo?: (courseName?: string) => void;
    openDemoModal?: (courseName?: string) => void;
  } | null) || {};
  const onOpenDemo = context.handleOpenDemo || context.openDemoModal || (() => {});

  const resolvedSlug = explicitSlug || courseSlug;
  const course = getCourseBySlug(resolvedSlug);

  if (!course) {
    return <NotFoundPage entityLabel="Course" />;
  }

  const relatedCourses = getRelatedCoursesFor(course);

  return (
    <CourseDetailTemplate
      key={course.slug}
      course={course}
      relatedCourses={relatedCourses}
      onOpenDemo={onOpenDemo}
    />
  );
};

export default CoursePage;
