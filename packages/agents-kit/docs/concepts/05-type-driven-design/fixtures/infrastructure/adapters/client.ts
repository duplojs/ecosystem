import { ClientRepositoryPort } from "../../business/applications/ports";
import * as DEither from "@duplojs/lang/either";
import { database } from "../providers";

export const clientRepository = ClientRepositoryPort.createImplementation({
	findById: (id) => Promise.resolve(DEither.toMaybe(database.client.get(id))),
	save: (entity) => {
		database.client.set(entity.id, entity);
		return Promise.resolve(entity);
	},
});
