// React hooks over the resource fetchers. Screens import ONLY from here (or `resources.ts`
// for one-off calls) — never from `mockData.ts`. Each hook returns a uniform
// { data, loading, error } shape so loading skeletons and error states are wired in once.

import { useEffect, useState } from "react";
import {
  fetchCourses,
  fetchCourse,
  fetchQuiz,
  fetchBadges,
  fetchChildren,
  fetchChild,
  fetchChildDetail,
  fetchCourseVisibility,
  fetchNotifications,
  fetchClasses,
  fetchTeachers,
  fetchAvatars,
} from "./resources";

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

/** Run an async fetcher on mount / when `deps` change, with cancellation on unmount. */
function useAsync<T>(fn: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, loading: true, error: null });

  useEffect(() => {
    let active = true;
    setState({ data: null, loading: true, error: null });
    fn()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error: Error) => active && setState({ data: null, loading: false, error }));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

export const useCourses = () => useAsync(fetchCourses, []);
export const useCourse = (id: string) => useAsync(() => fetchCourse(id), [id]);
export const useQuiz = (courseId: string) => useAsync(() => fetchQuiz(courseId), [courseId]);
export const useBadges = () => useAsync(fetchBadges, []);
export const useChildren = () => useAsync(fetchChildren, []);
export const useChild = (id: string) => useAsync(() => fetchChild(id), [id]);
export const useChildDetail = (id: string) => useAsync(() => fetchChildDetail(id), [id]);
export const useCourseVisibility = () => useAsync(fetchCourseVisibility, []);
export const useNotifications = () => useAsync(fetchNotifications, []);
export const useClasses = () => useAsync(fetchClasses, []);
export const useTeachers = () => useAsync(fetchTeachers, []);
export const useAvatars = () => useAsync(fetchAvatars, []);
