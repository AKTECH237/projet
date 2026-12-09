import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
    /**
   * ## Prisma Client
   *
   * Type-safe database client for TypeScript
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Utilisateurs
   * const utilisateurs = await prisma.utilisateur.findMany()
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Utilisateurs
 * const utilisateurs = await prisma.utilisateur.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://pris.ly/d/raw-queries).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.utilisateur`: Exposes CRUD operations for the **Utilisateur** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more Utilisateurs
  * const utilisateurs = await prisma.utilisateur.findMany()
  * ```
  */
    get utilisateur(): Prisma.UtilisateurDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.categorie`: Exposes CRUD operations for the **Categorie** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Categories
      * const categories = await prisma.categorie.findMany()
      * ```
      */
    get categorie(): Prisma.CategorieDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.produit`: Exposes CRUD operations for the **Produit** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Produits
      * const produits = await prisma.produit.findMany()
      * ```
      */
    get produit(): Prisma.ProduitDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.photoProduit`: Exposes CRUD operations for the **PhotoProduit** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PhotoProduits
      * const photoProduits = await prisma.photoProduit.findMany()
      * ```
      */
    get photoProduit(): Prisma.PhotoProduitDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.conversation`: Exposes CRUD operations for the **Conversation** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Conversations
      * const conversations = await prisma.conversation.findMany()
      * ```
      */
    get conversation(): Prisma.ConversationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.participant`: Exposes CRUD operations for the **Participant** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Participants
      * const participants = await prisma.participant.findMany()
      * ```
      */
    get participant(): Prisma.ParticipantDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.message`: Exposes CRUD operations for the **Message** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Messages
      * const messages = await prisma.message.findMany()
      * ```
      */
    get message(): Prisma.MessageDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.sessionChatbot`: Exposes CRUD operations for the **SessionChatbot** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SessionChatbots
      * const sessionChatbots = await prisma.sessionChatbot.findMany()
      * ```
      */
    get sessionChatbot(): Prisma.SessionChatbotDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.messageChatbot`: Exposes CRUD operations for the **MessageChatbot** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MessageChatbots
      * const messageChatbots = await prisma.messageChatbot.findMany()
      * ```
      */
    get messageChatbot(): Prisma.MessageChatbotDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.avis`: Exposes CRUD operations for the **Avis** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Avis
      * const avis = await prisma.avis.findMany()
      * ```
      */
    get avis(): Prisma.AvisDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.signalement`: Exposes CRUD operations for the **Signalement** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Signalements
      * const signalements = await prisma.signalement.findMany()
      * ```
      */
    get signalement(): Prisma.SignalementDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.historique`: Exposes CRUD operations for the **Historique** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Historiques
      * const historiques = await prisma.historique.findMany()
      * ```
      */
    get historique(): Prisma.HistoriqueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.depense`: Exposes CRUD operations for the **Depense** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Depenses
      * const depenses = await prisma.depense.findMany()
      * ```
      */
    get depense(): Prisma.DepenseDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.recette`: Exposes CRUD operations for the **Recette** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Recettes
      * const recettes = await prisma.recette.findMany()
      * ```
      */
    get recette(): Prisma.RecetteDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
//# sourceMappingURL=class.d.ts.map