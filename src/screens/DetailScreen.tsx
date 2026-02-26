import React, { Suspense } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRecipeDetail } from '../hooks/useRecipeResource';
import RecipeCard from '../components/RecipeCard';
import { LoadingIndicator } from '../components/Feedback';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailContent = ({ route }: Props) => {
  const { recipeId } = route.params;
  const recipe = useRecipeDetail(recipeId);
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Reusable Component from Home */}
      <RecipeCard recipe={recipe} isDetail />

      <View style={styles.detailsBody}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Recipe Instructions
        </Text>
        {recipe.instructions.map((instruction, index) => (
          <Text
            key={`instruction-${index}-${instruction.slice(0, 10)}`}
            style={[styles.instruction, { color: colors.textSecondary }]}
          >
            {index + 1}. {instruction}
          </Text>
        ))}

        <View style={[styles.infoRow, { borderBottomColor: colors.divider }]}>
          <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
            Cuisine
          </Text>
          <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
            {recipe.cuisine}
          </Text>
        </View>

        <View style={[styles.infoRow, { borderBottomColor: colors.divider }]}>
          <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
            Servings
          </Text>
          <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
            {recipe.servings}
          </Text>
        </View>

        <View style={[styles.infoRow, { borderBottomColor: colors.divider }]}>
          <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
            Prep Time
          </Text>
          <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
            {recipe.prepTimeMinutes} min
          </Text>
        </View>

        <View style={[styles.infoRow, { borderBottomColor: colors.divider }]}>
          <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
            Cook Time
          </Text>
          <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
            {recipe.cookTimeMinutes} min
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Ingredients
        </Text>
        {recipe.ingredients.map((ingredient, index) => (
          <Text
            key={`ingredient-${index}-${ingredient.slice(0, 10)}`}
            style={[styles.ingredient, { color: colors.textSecondary }]}
          >
            • {ingredient}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
};

const DetailScreen = (props: Props) => {
  return (
    <Suspense fallback={<LoadingIndicator />}>
      <DetailContent {...props} />
    </Suspense>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  detailsBody: { padding: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  description: { fontSize: 15, lineHeight: 22 },
  instruction: { fontSize: 15, lineHeight: 22, marginBottom: 8 },
  ingredient: { fontSize: 15, lineHeight: 22, marginBottom: 4 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  infoLabel: { fontSize: 14, fontWeight: '500' },
  infoValue: { fontSize: 14, fontWeight: '600', textTransform: 'capitalize' },
  gallery: { marginTop: 12, marginBottom: 30 },
  galleryImage: {
    width: 200,
    height: 150,
    borderRadius: 12,
    marginRight: 12,
  },
});

export default DetailScreen;
