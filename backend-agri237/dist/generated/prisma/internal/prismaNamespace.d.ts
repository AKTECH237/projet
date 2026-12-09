import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
/**
 * Prisma Errors
 */
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
/**
 * Decimal.js
 */
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
/**
* Extensions
*/
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
/**
 * Prisma Client JS version: 7.10.1
 * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
 */
export declare const prismaVersion: PrismaVersion;
/**
 * Utility Types
 */
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: runtime.DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: runtime.JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
/**
 * Subset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
 */
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
/**
 * Resolved type of the argument passed to the `PrismaClient` constructor.
 *
 * When called without a narrower options type (the common case), this resolves
 * to `PrismaClientOptions` directly, which produces a clear TypeScript error
 * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
 * the argument is missing or incomplete. When the user supplies a narrower
 * options type (e.g. via a literal), it falls back to `Subset` to keep
 * filtering out unknown properties.
 */
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
/**
 * SelectSubset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
 * Additionally, it validates, if both select and include are present. If the case, it errors.
 */
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
/**
 * Subset + Intersection
 * @desc From `T` pick properties that exist in `U` and intersect `K`
 */
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
/**
 * XOR is needed to have a real mutually exclusive union type
 * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
 */
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
/**
 * Is T a Record?
 */
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
/**
 * If it's T[], return T
 */
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
/**
 * From ts-toolbelt
 */
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
/** Helper Types for "Merge" **/
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | ({
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O) : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
/** End Helper Types for "Merge" **/
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
/**
 * Convert tuple to union
 */
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
/**
 * Like `Pick`, but additionally can also accept an array of keys
 */
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
/**
 * Exclude all keys with underscores
 */
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Utilisateur: 'Utilisateur';
    readonly Categorie: 'Categorie';
    readonly Produit: 'Produit';
    readonly PhotoProduit: 'PhotoProduit';
    readonly Conversation: 'Conversation';
    readonly Participant: 'Participant';
    readonly Message: 'Message';
    readonly SessionChatbot: 'SessionChatbot';
    readonly MessageChatbot: 'MessageChatbot';
    readonly Avis: 'Avis';
    readonly Signalement: 'Signalement';
    readonly Historique: 'Historique';
    readonly Depense: 'Depense';
    readonly Recette: 'Recette';
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "utilisateur" | "categorie" | "produit" | "photoProduit" | "conversation" | "participant" | "message" | "sessionChatbot" | "messageChatbot" | "avis" | "signalement" | "historique" | "depense" | "recette";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Utilisateur: {
            payload: Prisma.$UtilisateurPayload<ExtArgs>;
            fields: Prisma.UtilisateurFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UtilisateurFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UtilisateurFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
                };
                findFirst: {
                    args: Prisma.UtilisateurFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UtilisateurFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
                };
                findMany: {
                    args: Prisma.UtilisateurFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>[];
                };
                create: {
                    args: Prisma.UtilisateurCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
                };
                createMany: {
                    args: Prisma.UtilisateurCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UtilisateurCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>[];
                };
                delete: {
                    args: Prisma.UtilisateurDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
                };
                update: {
                    args: Prisma.UtilisateurUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
                };
                deleteMany: {
                    args: Prisma.UtilisateurDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UtilisateurUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UtilisateurUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>[];
                };
                upsert: {
                    args: Prisma.UtilisateurUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
                };
                aggregate: {
                    args: Prisma.UtilisateurAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUtilisateur>;
                };
                groupBy: {
                    args: Prisma.UtilisateurGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UtilisateurGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UtilisateurCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UtilisateurCountAggregateOutputType> | number;
                };
            };
        };
        Categorie: {
            payload: Prisma.$CategoriePayload<ExtArgs>;
            fields: Prisma.CategorieFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CategorieFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CategorieFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>;
                };
                findFirst: {
                    args: Prisma.CategorieFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CategorieFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>;
                };
                findMany: {
                    args: Prisma.CategorieFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>[];
                };
                create: {
                    args: Prisma.CategorieCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>;
                };
                createMany: {
                    args: Prisma.CategorieCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CategorieCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>[];
                };
                delete: {
                    args: Prisma.CategorieDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>;
                };
                update: {
                    args: Prisma.CategorieUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>;
                };
                deleteMany: {
                    args: Prisma.CategorieDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CategorieUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CategorieUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>[];
                };
                upsert: {
                    args: Prisma.CategorieUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CategoriePayload>;
                };
                aggregate: {
                    args: Prisma.CategorieAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCategorie>;
                };
                groupBy: {
                    args: Prisma.CategorieGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CategorieGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CategorieCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CategorieCountAggregateOutputType> | number;
                };
            };
        };
        Produit: {
            payload: Prisma.$ProduitPayload<ExtArgs>;
            fields: Prisma.ProduitFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProduitFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProduitFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>;
                };
                findFirst: {
                    args: Prisma.ProduitFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProduitFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>;
                };
                findMany: {
                    args: Prisma.ProduitFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>[];
                };
                create: {
                    args: Prisma.ProduitCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>;
                };
                createMany: {
                    args: Prisma.ProduitCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProduitCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>[];
                };
                delete: {
                    args: Prisma.ProduitDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>;
                };
                update: {
                    args: Prisma.ProduitUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>;
                };
                deleteMany: {
                    args: Prisma.ProduitDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProduitUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProduitUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>[];
                };
                upsert: {
                    args: Prisma.ProduitUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProduitPayload>;
                };
                aggregate: {
                    args: Prisma.ProduitAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProduit>;
                };
                groupBy: {
                    args: Prisma.ProduitGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProduitGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProduitCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProduitCountAggregateOutputType> | number;
                };
            };
        };
        PhotoProduit: {
            payload: Prisma.$PhotoProduitPayload<ExtArgs>;
            fields: Prisma.PhotoProduitFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PhotoProduitFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PhotoProduitFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>;
                };
                findFirst: {
                    args: Prisma.PhotoProduitFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PhotoProduitFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>;
                };
                findMany: {
                    args: Prisma.PhotoProduitFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>[];
                };
                create: {
                    args: Prisma.PhotoProduitCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>;
                };
                createMany: {
                    args: Prisma.PhotoProduitCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PhotoProduitCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>[];
                };
                delete: {
                    args: Prisma.PhotoProduitDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>;
                };
                update: {
                    args: Prisma.PhotoProduitUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>;
                };
                deleteMany: {
                    args: Prisma.PhotoProduitDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PhotoProduitUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PhotoProduitUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>[];
                };
                upsert: {
                    args: Prisma.PhotoProduitUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PhotoProduitPayload>;
                };
                aggregate: {
                    args: Prisma.PhotoProduitAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePhotoProduit>;
                };
                groupBy: {
                    args: Prisma.PhotoProduitGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PhotoProduitGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PhotoProduitCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PhotoProduitCountAggregateOutputType> | number;
                };
            };
        };
        Conversation: {
            payload: Prisma.$ConversationPayload<ExtArgs>;
            fields: Prisma.ConversationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ConversationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ConversationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>;
                };
                findFirst: {
                    args: Prisma.ConversationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ConversationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>;
                };
                findMany: {
                    args: Prisma.ConversationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>[];
                };
                create: {
                    args: Prisma.ConversationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>;
                };
                createMany: {
                    args: Prisma.ConversationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ConversationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>[];
                };
                delete: {
                    args: Prisma.ConversationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>;
                };
                update: {
                    args: Prisma.ConversationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>;
                };
                deleteMany: {
                    args: Prisma.ConversationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ConversationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ConversationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>[];
                };
                upsert: {
                    args: Prisma.ConversationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConversationPayload>;
                };
                aggregate: {
                    args: Prisma.ConversationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConversation>;
                };
                groupBy: {
                    args: Prisma.ConversationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConversationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ConversationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConversationCountAggregateOutputType> | number;
                };
            };
        };
        Participant: {
            payload: Prisma.$ParticipantPayload<ExtArgs>;
            fields: Prisma.ParticipantFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ParticipantFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ParticipantFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>;
                };
                findFirst: {
                    args: Prisma.ParticipantFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ParticipantFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>;
                };
                findMany: {
                    args: Prisma.ParticipantFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>[];
                };
                create: {
                    args: Prisma.ParticipantCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>;
                };
                createMany: {
                    args: Prisma.ParticipantCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ParticipantCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>[];
                };
                delete: {
                    args: Prisma.ParticipantDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>;
                };
                update: {
                    args: Prisma.ParticipantUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>;
                };
                deleteMany: {
                    args: Prisma.ParticipantDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ParticipantUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ParticipantUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>[];
                };
                upsert: {
                    args: Prisma.ParticipantUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ParticipantPayload>;
                };
                aggregate: {
                    args: Prisma.ParticipantAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateParticipant>;
                };
                groupBy: {
                    args: Prisma.ParticipantGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ParticipantGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ParticipantCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ParticipantCountAggregateOutputType> | number;
                };
            };
        };
        Message: {
            payload: Prisma.$MessagePayload<ExtArgs>;
            fields: Prisma.MessageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MessageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MessageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>;
                };
                findFirst: {
                    args: Prisma.MessageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MessageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>;
                };
                findMany: {
                    args: Prisma.MessageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>[];
                };
                create: {
                    args: Prisma.MessageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>;
                };
                createMany: {
                    args: Prisma.MessageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MessageCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>[];
                };
                delete: {
                    args: Prisma.MessageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>;
                };
                update: {
                    args: Prisma.MessageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>;
                };
                deleteMany: {
                    args: Prisma.MessageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MessageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MessageUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>[];
                };
                upsert: {
                    args: Prisma.MessageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessagePayload>;
                };
                aggregate: {
                    args: Prisma.MessageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMessage>;
                };
                groupBy: {
                    args: Prisma.MessageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MessageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MessageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MessageCountAggregateOutputType> | number;
                };
            };
        };
        SessionChatbot: {
            payload: Prisma.$SessionChatbotPayload<ExtArgs>;
            fields: Prisma.SessionChatbotFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SessionChatbotFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SessionChatbotFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>;
                };
                findFirst: {
                    args: Prisma.SessionChatbotFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SessionChatbotFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>;
                };
                findMany: {
                    args: Prisma.SessionChatbotFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>[];
                };
                create: {
                    args: Prisma.SessionChatbotCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>;
                };
                createMany: {
                    args: Prisma.SessionChatbotCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SessionChatbotCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>[];
                };
                delete: {
                    args: Prisma.SessionChatbotDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>;
                };
                update: {
                    args: Prisma.SessionChatbotUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>;
                };
                deleteMany: {
                    args: Prisma.SessionChatbotDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SessionChatbotUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SessionChatbotUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>[];
                };
                upsert: {
                    args: Prisma.SessionChatbotUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionChatbotPayload>;
                };
                aggregate: {
                    args: Prisma.SessionChatbotAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSessionChatbot>;
                };
                groupBy: {
                    args: Prisma.SessionChatbotGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionChatbotGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SessionChatbotCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionChatbotCountAggregateOutputType> | number;
                };
            };
        };
        MessageChatbot: {
            payload: Prisma.$MessageChatbotPayload<ExtArgs>;
            fields: Prisma.MessageChatbotFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MessageChatbotFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MessageChatbotFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>;
                };
                findFirst: {
                    args: Prisma.MessageChatbotFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MessageChatbotFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>;
                };
                findMany: {
                    args: Prisma.MessageChatbotFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>[];
                };
                create: {
                    args: Prisma.MessageChatbotCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>;
                };
                createMany: {
                    args: Prisma.MessageChatbotCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MessageChatbotCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>[];
                };
                delete: {
                    args: Prisma.MessageChatbotDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>;
                };
                update: {
                    args: Prisma.MessageChatbotUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>;
                };
                deleteMany: {
                    args: Prisma.MessageChatbotDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MessageChatbotUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MessageChatbotUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>[];
                };
                upsert: {
                    args: Prisma.MessageChatbotUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MessageChatbotPayload>;
                };
                aggregate: {
                    args: Prisma.MessageChatbotAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMessageChatbot>;
                };
                groupBy: {
                    args: Prisma.MessageChatbotGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MessageChatbotGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MessageChatbotCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MessageChatbotCountAggregateOutputType> | number;
                };
            };
        };
        Avis: {
            payload: Prisma.$AvisPayload<ExtArgs>;
            fields: Prisma.AvisFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AvisFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AvisFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>;
                };
                findFirst: {
                    args: Prisma.AvisFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AvisFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>;
                };
                findMany: {
                    args: Prisma.AvisFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>[];
                };
                create: {
                    args: Prisma.AvisCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>;
                };
                createMany: {
                    args: Prisma.AvisCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AvisCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>[];
                };
                delete: {
                    args: Prisma.AvisDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>;
                };
                update: {
                    args: Prisma.AvisUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>;
                };
                deleteMany: {
                    args: Prisma.AvisDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AvisUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AvisUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>[];
                };
                upsert: {
                    args: Prisma.AvisUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AvisPayload>;
                };
                aggregate: {
                    args: Prisma.AvisAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAvis>;
                };
                groupBy: {
                    args: Prisma.AvisGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AvisGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AvisCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AvisCountAggregateOutputType> | number;
                };
            };
        };
        Signalement: {
            payload: Prisma.$SignalementPayload<ExtArgs>;
            fields: Prisma.SignalementFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SignalementFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SignalementFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>;
                };
                findFirst: {
                    args: Prisma.SignalementFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SignalementFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>;
                };
                findMany: {
                    args: Prisma.SignalementFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>[];
                };
                create: {
                    args: Prisma.SignalementCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>;
                };
                createMany: {
                    args: Prisma.SignalementCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SignalementCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>[];
                };
                delete: {
                    args: Prisma.SignalementDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>;
                };
                update: {
                    args: Prisma.SignalementUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>;
                };
                deleteMany: {
                    args: Prisma.SignalementDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SignalementUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SignalementUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>[];
                };
                upsert: {
                    args: Prisma.SignalementUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SignalementPayload>;
                };
                aggregate: {
                    args: Prisma.SignalementAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSignalement>;
                };
                groupBy: {
                    args: Prisma.SignalementGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SignalementGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SignalementCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SignalementCountAggregateOutputType> | number;
                };
            };
        };
        Historique: {
            payload: Prisma.$HistoriquePayload<ExtArgs>;
            fields: Prisma.HistoriqueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.HistoriqueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.HistoriqueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>;
                };
                findFirst: {
                    args: Prisma.HistoriqueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.HistoriqueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>;
                };
                findMany: {
                    args: Prisma.HistoriqueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>[];
                };
                create: {
                    args: Prisma.HistoriqueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>;
                };
                createMany: {
                    args: Prisma.HistoriqueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.HistoriqueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>[];
                };
                delete: {
                    args: Prisma.HistoriqueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>;
                };
                update: {
                    args: Prisma.HistoriqueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>;
                };
                deleteMany: {
                    args: Prisma.HistoriqueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.HistoriqueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.HistoriqueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>[];
                };
                upsert: {
                    args: Prisma.HistoriqueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HistoriquePayload>;
                };
                aggregate: {
                    args: Prisma.HistoriqueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateHistorique>;
                };
                groupBy: {
                    args: Prisma.HistoriqueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.HistoriqueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.HistoriqueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.HistoriqueCountAggregateOutputType> | number;
                };
            };
        };
        Depense: {
            payload: Prisma.$DepensePayload<ExtArgs>;
            fields: Prisma.DepenseFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DepenseFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DepenseFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>;
                };
                findFirst: {
                    args: Prisma.DepenseFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DepenseFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>;
                };
                findMany: {
                    args: Prisma.DepenseFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>[];
                };
                create: {
                    args: Prisma.DepenseCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>;
                };
                createMany: {
                    args: Prisma.DepenseCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DepenseCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>[];
                };
                delete: {
                    args: Prisma.DepenseDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>;
                };
                update: {
                    args: Prisma.DepenseUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>;
                };
                deleteMany: {
                    args: Prisma.DepenseDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DepenseUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DepenseUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>[];
                };
                upsert: {
                    args: Prisma.DepenseUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepensePayload>;
                };
                aggregate: {
                    args: Prisma.DepenseAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDepense>;
                };
                groupBy: {
                    args: Prisma.DepenseGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DepenseGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DepenseCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DepenseCountAggregateOutputType> | number;
                };
            };
        };
        Recette: {
            payload: Prisma.$RecettePayload<ExtArgs>;
            fields: Prisma.RecetteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RecetteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RecetteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>;
                };
                findFirst: {
                    args: Prisma.RecetteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RecetteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>;
                };
                findMany: {
                    args: Prisma.RecetteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>[];
                };
                create: {
                    args: Prisma.RecetteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>;
                };
                createMany: {
                    args: Prisma.RecetteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RecetteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>[];
                };
                delete: {
                    args: Prisma.RecetteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>;
                };
                update: {
                    args: Prisma.RecetteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>;
                };
                deleteMany: {
                    args: Prisma.RecetteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RecetteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RecetteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>[];
                };
                upsert: {
                    args: Prisma.RecetteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RecettePayload>;
                };
                aggregate: {
                    args: Prisma.RecetteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRecette>;
                };
                groupBy: {
                    args: Prisma.RecetteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RecetteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RecetteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RecetteCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
/**
 * Enums
 */
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: 'ReadUncommitted';
    readonly ReadCommitted: 'ReadCommitted';
    readonly RepeatableRead: 'RepeatableRead';
    readonly Serializable: 'Serializable';
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UtilisateurScalarFieldEnum: {
    readonly id: 'id';
    readonly nom: 'nom';
    readonly prenom: 'prenom';
    readonly email: 'email';
    readonly googleId: 'googleId';
    readonly telephone: 'telephone';
    readonly motDePasse: 'motDePasse';
    readonly resetPasswordToken: 'resetPasswordToken';
    readonly resetPasswordExpires: 'resetPasswordExpires';
    readonly role: 'role';
    readonly estAgriculteur: 'estAgriculteur';
    readonly photoUrl: 'photoUrl';
    readonly adresse: 'adresse';
    readonly estActif: 'estActif';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type UtilisateurScalarFieldEnum = (typeof UtilisateurScalarFieldEnum)[keyof typeof UtilisateurScalarFieldEnum];
export declare const CategorieScalarFieldEnum: {
    readonly id: 'id';
    readonly nom: 'nom';
    readonly description: 'description';
    readonly createdAt: 'createdAt';
};
export type CategorieScalarFieldEnum = (typeof CategorieScalarFieldEnum)[keyof typeof CategorieScalarFieldEnum];
export declare const ProduitScalarFieldEnum: {
    readonly id: 'id';
    readonly nom: 'nom';
    readonly description: 'description';
    readonly prix: 'prix';
    readonly unite: 'unite';
    readonly localisation: 'localisation';
    readonly estDisponible: 'estDisponible';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly vendeurId: 'vendeurId';
    readonly categorieId: 'categorieId';
};
export type ProduitScalarFieldEnum = (typeof ProduitScalarFieldEnum)[keyof typeof ProduitScalarFieldEnum];
export declare const PhotoProduitScalarFieldEnum: {
    readonly id: 'id';
    readonly url: 'url';
    readonly estPrincipale: 'estPrincipale';
    readonly produitId: 'produitId';
};
export type PhotoProduitScalarFieldEnum = (typeof PhotoProduitScalarFieldEnum)[keyof typeof PhotoProduitScalarFieldEnum];
export declare const ConversationScalarFieldEnum: {
    readonly id: 'id';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly produitId: 'produitId';
};
export type ConversationScalarFieldEnum = (typeof ConversationScalarFieldEnum)[keyof typeof ConversationScalarFieldEnum];
export declare const ParticipantScalarFieldEnum: {
    readonly conversationId: 'conversationId';
    readonly utilisateurId: 'utilisateurId';
    readonly rejointLe: 'rejointLe';
    readonly dernierLuLe: 'dernierLuLe';
};
export type ParticipantScalarFieldEnum = (typeof ParticipantScalarFieldEnum)[keyof typeof ParticipantScalarFieldEnum];
export declare const MessageScalarFieldEnum: {
    readonly id: 'id';
    readonly contenu: 'contenu';
    readonly imageUrl: 'imageUrl';
    readonly createdAt: 'createdAt';
    readonly conversationId: 'conversationId';
    readonly expediteurId: 'expediteurId';
};
export type MessageScalarFieldEnum = (typeof MessageScalarFieldEnum)[keyof typeof MessageScalarFieldEnum];
export declare const SessionChatbotScalarFieldEnum: {
    readonly id: 'id';
    readonly titre: 'titre';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
};
export type SessionChatbotScalarFieldEnum = (typeof SessionChatbotScalarFieldEnum)[keyof typeof SessionChatbotScalarFieldEnum];
export declare const MessageChatbotScalarFieldEnum: {
    readonly id: 'id';
    readonly expediteur: 'expediteur';
    readonly contenu: 'contenu';
    readonly createdAt: 'createdAt';
    readonly sessionId: 'sessionId';
};
export type MessageChatbotScalarFieldEnum = (typeof MessageChatbotScalarFieldEnum)[keyof typeof MessageChatbotScalarFieldEnum];
export declare const AvisScalarFieldEnum: {
    readonly id: 'id';
    readonly note: 'note';
    readonly commentaire: 'commentaire';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly auteurId: 'auteurId';
    readonly agriculteurId: 'agriculteurId';
};
export type AvisScalarFieldEnum = (typeof AvisScalarFieldEnum)[keyof typeof AvisScalarFieldEnum];
export declare const SignalementScalarFieldEnum: {
    readonly id: 'id';
    readonly motif: 'motif';
    readonly description: 'description';
    readonly statut: 'statut';
    readonly createdAt: 'createdAt';
    readonly traiteLe: 'traiteLe';
    readonly auteurId: 'auteurId';
    readonly cibleId: 'cibleId';
    readonly produitId: 'produitId';
    readonly adminId: 'adminId';
};
export type SignalementScalarFieldEnum = (typeof SignalementScalarFieldEnum)[keyof typeof SignalementScalarFieldEnum];
export declare const HistoriqueScalarFieldEnum: {
    readonly id: 'id';
    readonly action: 'action';
    readonly details: 'details';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
    readonly produitId: 'produitId';
};
export type HistoriqueScalarFieldEnum = (typeof HistoriqueScalarFieldEnum)[keyof typeof HistoriqueScalarFieldEnum];
export declare const DepenseScalarFieldEnum: {
    readonly id: 'id';
    readonly libelle: 'libelle';
    readonly montant: 'montant';
    readonly categorie: 'categorie';
    readonly description: 'description';
    readonly date: 'date';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
};
export type DepenseScalarFieldEnum = (typeof DepenseScalarFieldEnum)[keyof typeof DepenseScalarFieldEnum];
export declare const RecetteScalarFieldEnum: {
    readonly id: 'id';
    readonly libelle: 'libelle';
    readonly montant: 'montant';
    readonly categorie: 'categorie';
    readonly description: 'description';
    readonly date: 'date';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
    readonly produitId: 'produitId';
};
export type RecetteScalarFieldEnum = (typeof RecetteScalarFieldEnum)[keyof typeof RecetteScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: 'asc';
    readonly desc: 'desc';
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: 'default';
    readonly insensitive: 'insensitive';
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: 'first';
    readonly last: 'last';
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
/**
 * Field references
 */
/**
 * Reference to a field of type 'String'
 */
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
/**
 * Reference to a field of type 'String[]'
 */
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
/**
 * Reference to a field of type 'DateTime'
 */
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
/**
 * Reference to a field of type 'DateTime[]'
 */
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
/**
 * Reference to a field of type 'Role'
 */
export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>;
/**
 * Reference to a field of type 'Role[]'
 */
export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>;
/**
 * Reference to a field of type 'Boolean'
 */
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
/**
 * Reference to a field of type 'Decimal'
 */
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
/**
 * Reference to a field of type 'Decimal[]'
 */
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
/**
 * Reference to a field of type 'ExpediteurChatbot'
 */
export type EnumExpediteurChatbotFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ExpediteurChatbot'>;
/**
 * Reference to a field of type 'ExpediteurChatbot[]'
 */
export type ListEnumExpediteurChatbotFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ExpediteurChatbot[]'>;
/**
 * Reference to a field of type 'Int'
 */
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
/**
 * Reference to a field of type 'Int[]'
 */
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
/**
 * Reference to a field of type 'StatutSignalement'
 */
export type EnumStatutSignalementFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutSignalement'>;
/**
 * Reference to a field of type 'StatutSignalement[]'
 */
export type ListEnumStatutSignalementFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutSignalement[]'>;
/**
 * Reference to a field of type 'TypeAction'
 */
export type EnumTypeActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeAction'>;
/**
 * Reference to a field of type 'TypeAction[]'
 */
export type ListEnumTypeActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeAction[]'>;
/**
 * Reference to a field of type 'Float'
 */
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
/**
 * Reference to a field of type 'Float[]'
 */
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
/**
 * Batch Payload for updateMany & deleteMany & createMany
 */
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
/**
 * Options common to all variants of `PrismaClientOptions`, regardless of whether you connect to your database through a driver adapter or through Prisma Accelerate.
 */
export interface PrismaClientBaseOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: GlobalOmitConfig;
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[];
    /**
     * Optional maximum size for the query plan cache. If not provided, a default size will be used.
     * A value of `0` can be used to disable the cache entirely. A higher cache size can improve
     * performance for applications that execute a large number of unique queries, while a smaller
     * cache size can reduce memory usage.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   queryPlanCacheMaxSize: 100,
     * })
     * ```
     */
    queryPlanCacheMaxSize?: number;
}
/**
 * `PrismaClient` options for connecting to your database through Prisma Accelerate instead of a driver adapter.
 *
 * Learn more: https://pris.ly/d/accelerate
 */
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     *
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl: string;
    adapter?: never;
}
/**
 * `PrismaClient` options for connecting to your database through a driver adapter. This is the common case in Prisma 7.
 *
 * Learn more: https://pris.ly/d/driver-adapters
 */
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     *
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     *
     * Learn more: https://pris.ly/d/driver-adapters
     *
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     *
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
/**
 * Options passed to the `PrismaClient` constructor.
 *
 * A driver adapter (or, alternatively, a Prisma Accelerate URL) is **required**. See {@link PrismaClientOptionsWithAdapter} and {@link PrismaClientOptionsWithAccelerateUrl} for the two variants. All other properties live in {@link PrismaClientBaseOptions} and are optional.
 *
 * Learn more about driver adapters: https://pris.ly/d/driver-adapters
 */
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    utilisateur?: Prisma.UtilisateurOmit;
    categorie?: Prisma.CategorieOmit;
    produit?: Prisma.ProduitOmit;
    photoProduit?: Prisma.PhotoProduitOmit;
    conversation?: Prisma.ConversationOmit;
    participant?: Prisma.ParticipantOmit;
    message?: Prisma.MessageOmit;
    sessionChatbot?: Prisma.SessionChatbotOmit;
    messageChatbot?: Prisma.MessageChatbotOmit;
    avis?: Prisma.AvisOmit;
    signalement?: Prisma.SignalementOmit;
    historique?: Prisma.HistoriqueOmit;
    depense?: Prisma.DepenseOmit;
    recette?: Prisma.RecetteOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
/**
 * `PrismaClient` proxy available in interactive transactions.
 */
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
//# sourceMappingURL=prismaNamespace.d.ts.map