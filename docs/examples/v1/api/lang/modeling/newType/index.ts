// @errors: 2345
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const UserId = DModeling.createNewType("UserId", DDataStructure.string());
type UserId = DDataStructure.StructureValue<typeof UserId>;

const OrderId = DModeling.createNewType("OrderId", DDataStructure.string());

const userId = DEither.unwrapRightOrThrow(UserId.map("user-42"));
//    ^?
const orderId = DEither.unwrapRightOrThrow(OrderId.map("order-42"));

declare function findUser(id: UserId): unknown;

findUser(userId);
// @ts-expect-error An order identifier is not a user identifier.
findUser(orderId);

const upper = userId.toUpperCase();
//    ^?
// @ts-expect-error Transforming the string does not preserve its identity.
findUser(upper);
