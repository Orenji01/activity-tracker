import type { Ref } from "vue";
import type { Activity } from "../../interfaces/activities";

export default function (activities: Ref<Activity[] | undefined>) {
  const search = ref("");

  const filteredActivities = computed(() => {
    const searchTerm = search.value.trim().toLowerCase();

    return (activities.value ?? []).filter((activity) =>
      activity.title.toLowerCase().includes(searchTerm),
    );
  });

  return { search, filteredActivities };
}
