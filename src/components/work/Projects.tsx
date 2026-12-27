import { getPosts } from '@/app/utils/utils';
import { Flex, Heading, Text } from '@/once-ui/components';

import { ProjectCard } from '@/components';
import styles from './Projects.module.scss';

interface ProjectsProps {
    featured?: boolean;
    locale: string;
}

export function Projects({ featured, locale }: ProjectsProps) {
    let allProjects = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);

    const sortedProjects = allProjects.sort((a, b) => {
        return Number(b.metadata.featured) - Number(a.metadata.featured)
            || new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
    });

    if (featured) {
        return (
            <Flex fillWidth gap="xl" paddingX="l" direction="column">
                {sortedProjects.filter((post) => post.metadata.featured).map((post) => (
                    <ProjectCard
                        key={post.slug}
                        href={`work/${post.slug}`}
                        images={post.metadata.images}
                        title={post.metadata.title}
                        description={post.metadata.summary}
                        content={post.content}
                        avatars={[]}/>
                ))}
            </Flex>
        );
    }

    // Group projects by technology category
    const projectsByCategory = sortedProjects.reduce((acc, project) => {
        const category = project.metadata.tag || 'Other';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(project);
        return acc;
    }, {} as Record<string, typeof sortedProjects>);

    // Define category order and styling
    const categoryOrder = [
        'Open Source',
        'Mobile Apps',
        'AI & Machine Learning',
        'Web Apps',
        'Other'
    ];

    const categoryDescriptions = {
        'Open Source': 'Free to use, fork and change',
        'Mobile Apps': 'Apps and games for your phone',
        'AI & Machine Learning': 'Computer vision, LLMs and research',
        'Web Apps': 'Tools, shops and dashboards',
        'Other': 'Experiments'
    };

    const categoryStyles = {
        'Open Source': styles.reactCategory,
        'Mobile Apps': styles.iosCategory,
        'AI & Machine Learning': styles.aiCategory,
        'Web Apps': styles.fullstackCategory,
        'Other': styles.otherCategory
    };

    return (
        <Flex
            fillWidth gap="xl" marginBottom="40" paddingX="l"
            direction="column">
            {categoryOrder.map((category) => {
                const projects = projectsByCategory[category];
                if (!projects || projects.length === 0) return null;

                return (
                    <div key={category} className={styles.categorySection}>
                        <div className={styles.categoryHeader}>
                            <Heading
                                as="h2"
                                variant="display-strong-s"
                                className={`${styles.categoryTitle} ${categoryStyles[category as keyof typeof categoryStyles]}`}
                            >
                                {category}
                            </Heading>
                            <Text variant="body-default-s" onBackground="neutral-weak">
                                {categoryDescriptions[category as keyof typeof categoryDescriptions]}
                            </Text>
                        </div>
                        <div className={styles.projectGrid}>
                            {projects.map((post) => (
                                <ProjectCard
                                    compact
                                    key={post.slug}
                                    href={`work/${post.slug}`}
                                    images={post.metadata.images}
                                    title={post.metadata.title}
                                    description={post.metadata.summary}
                                    content={post.content}
                                    avatars={post.metadata.team?.length > 1 ? post.metadata.team.map((member) => ({ src: member.avatar })) : []}/>
                            ))}
                        </div>
                    </div>
                );
            })}
        </Flex>
    );
}