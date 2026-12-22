/**
 * @title Décrire les entrées facultatives et les listes.
 *
 * Combiner arguments optionnels, valeurs de repli, flags et listes bornées.
 */
import * as DSCommand from "@duplojs/server/command";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";

export const previewCommand = DSCommand.create(
	"preview",
	{
		description: "Preview export parameters without writing files",
		subjects: [
			DSCommand.createArgument("source", DDataStructure.string()),
			DSCommand.createArgument("destination", DDataStructure.string(), { optional: true }),
		],
		options: [
			DSCommand.createOption("format", DDataStructure.literal(["json", "text"]), {
				required: true,
				aliases: ["f"],
				description: "Export format",
			}),
			DSCommand.createOption("limit", DDataStructure.number([
				DDataStructure.integer(),
				DDataStructure.greaterThanOrEqual(1),
				DDataStructure.lessThanOrEqual(100),
			]), { description: "Maximum number of entries" }),
			DSCommand.createBooleanOption("overwrite", { description: "Allow replacement" }),
			DSCommand.createArrayOption("include", DDataStructure.string(), {
				required: true,
				min: 1,
				max: 5,
				description: "Comma-separated entries to include",
			}),
		],
	},
	({ args, options }) => {
		type _CheckArgs = DCommon.ExpectType<
			typeof args,
			{
				readonly source: string;
				readonly destination: string | undefined;
			},
			"strict"
		>;
		type _CheckFormat = DCommon.ExpectType<
			typeof options.format,
			"json" | "text",
			"strict"
		>;
		type _CheckFlag = DCommon.ExpectType<
			typeof options.overwrite,
			boolean,
			"strict"
		>;

		// La liste obligatoire et son minimum garantissent l'accès sans absence.
		const firstEntry = DArray.first(options.include);
		type _CheckFirstEntry = DCommon.ExpectType<
			typeof firstEntry,
			string,
			"strict"
		>;

		DCommon.print({
			...args,
			...options,
			limit: options.limit ?? 20,
			firstEntry,
		});
	},
);

/*
Appel : user-cli preview ./src ./out --format=json --limit=20 --include=src,tests --overwrite
Placer les arguments facultatifs après les obligatoires. L'absence donne undefined.
createArrayOption reçoit le schéma d'un élément ; separator change la virgule par défaut.
Répéter l'option ne constitue pas un mécanisme d'accumulation.
min et max bornent une liste présente ; required rend sa présence obligatoire.
Le callback ne crée aucun fichier ; afficher les paramètres permet d'exercer les entrées.
*/
