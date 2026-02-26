import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Recipe } from '../types/recipe';
import { useTheme } from '../context/ThemeContext';

interface RecipeCardProps {
    recipe: Recipe;
    onPress?: () => void;
    isDetail?: boolean;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onPress, isDetail = false }) => {
    const { colors } = useTheme();

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            disabled={!onPress}
            style={[
                styles.container,
                { backgroundColor: colors.surface, shadowColor: colors.cardShadow },
                isDetail && [styles.detailContainer, { backgroundColor: colors.surfaceVariant, borderBottomColor: colors.border }]
            ]}
        >
            <Image
                source={{ uri: recipe.image }}
                style={[styles.image, { backgroundColor: colors.surfaceVariant }, isDetail && styles.detailImage]}
            />
            <View style={styles.info}>
                <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={2}>{recipe.name}</Text>
                <Text style={[styles.cuisine, { color: colors.textMuted }]}>{recipe.cuisine}</Text>
                <View style={styles.metaContainer}>
                    <Text style={[styles.difficulty, { color: colors.primary }]}>{recipe.difficulty}</Text>
                    <Text style={[styles.time, { color: colors.textSecondary }]}>
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                    </Text>
                </View>
                <View style={styles.ratingContainer}>
                    <Text style={[styles.rating, { color: colors.warning }]}>⭐ {recipe.rating}</Text>
                    <Text style={[styles.reviews, { color: colors.textMuted }]}>({recipe.reviewCount})</Text>
                </View>
                {!isDetail && (
                    <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
                        {recipe.instructions.slice(0, 2).join(' ')}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        marginVertical: 8,
        marginHorizontal: 16,
        flexDirection: 'row',
        padding: 12,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    detailContainer: {
        marginHorizontal: 0,
        marginVertical: 0,
        borderRadius: 0,
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    detailImage: {
        width: 120,
        height: 120,
    },
    info: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    cuisine: {
        fontSize: 12,
        marginTop: 2,
    },
    metaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 8,
    },
    difficulty: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    time: {
        fontSize: 12,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 4,
    },
    rating: {
        fontSize: 14,
        fontWeight: '600',
    },
    reviews: {
        fontSize: 12,
    },
    description: {
        fontSize: 13,
        marginTop: 4,
    },
});

export default RecipeCard;
