import * as DContainer from "@duplojs/lang/container";
import { type Client } from "../../business/domains";

export const database = {
	client: DContainer.createMap<Client.Id, Client.Entity>(),
};
