import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Utilisateur
 *
 */
export type UtilisateurModel = runtime.Types.Result.DefaultSelection<Prisma.$UtilisateurPayload>;
export type AggregateUtilisateur = {
    _count: UtilisateurCountAggregateOutputType | null;
    _min: UtilisateurMinAggregateOutputType | null;
    _max: UtilisateurMaxAggregateOutputType | null;
};
export type UtilisateurMinAggregateOutputType = {
    id: string | null;
    nom: string | null;
    prenom: string | null;
    email: string | null;
    googleId: string | null;
    telephone: string | null;
    motDePasse: string | null;
    resetPasswordToken: string | null;
    resetPasswordExpires: Date | null;
    role: $Enums.Role | null;
    estAgriculteur: boolean | null;
    photoUrl: string | null;
    adresse: string | null;
    estActif: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UtilisateurMaxAggregateOutputType = {
    id: string | null;
    nom: string | null;
    prenom: string | null;
    email: string | null;
    googleId: string | null;
    telephone: string | null;
    motDePasse: string | null;
    resetPasswordToken: string | null;
    resetPasswordExpires: Date | null;
    role: $Enums.Role | null;
    estAgriculteur: boolean | null;
    photoUrl: string | null;
    adresse: string | null;
    estActif: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UtilisateurCountAggregateOutputType = {
    id: number;
    nom: number;
    prenom: number;
    email: number;
    googleId: number;
    telephone: number;
    motDePasse: number;
    resetPasswordToken: number;
    resetPasswordExpires: number;
    role: number;
    estAgriculteur: number;
    photoUrl: number;
    adresse: number;
    estActif: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UtilisateurMinAggregateInputType = {
    id?: true;
    nom?: true;
    prenom?: true;
    email?: true;
    googleId?: true;
    telephone?: true;
    motDePasse?: true;
    resetPasswordToken?: true;
    resetPasswordExpires?: true;
    role?: true;
    estAgriculteur?: true;
    photoUrl?: true;
    adresse?: true;
    estActif?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UtilisateurMaxAggregateInputType = {
    id?: true;
    nom?: true;
    prenom?: true;
    email?: true;
    googleId?: true;
    telephone?: true;
    motDePasse?: true;
    resetPasswordToken?: true;
    resetPasswordExpires?: true;
    role?: true;
    estAgriculteur?: true;
    photoUrl?: true;
    adresse?: true;
    estActif?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UtilisateurCountAggregateInputType = {
    id?: true;
    nom?: true;
    prenom?: true;
    email?: true;
    googleId?: true;
    telephone?: true;
    motDePasse?: true;
    resetPasswordToken?: true;
    resetPasswordExpires?: true;
    role?: true;
    estAgriculteur?: true;
    photoUrl?: true;
    adresse?: true;
    estActif?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UtilisateurAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateur to aggregate.
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: Prisma.UtilisateurOrderByWithRelationInput | Prisma.UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Utilisateurs
    **/
    _count?: true | UtilisateurCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UtilisateurMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UtilisateurMaxAggregateInputType;
};
export type GetUtilisateurAggregateType<T extends UtilisateurAggregateArgs> = {
    [P in keyof T & keyof AggregateUtilisateur]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUtilisateur[P]> : Prisma.GetScalarType<T[P], AggregateUtilisateur[P]>;
};
export type UtilisateurGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UtilisateurWhereInput;
    orderBy?: Prisma.UtilisateurOrderByWithAggregationInput | Prisma.UtilisateurOrderByWithAggregationInput[];
    by: Prisma.UtilisateurScalarFieldEnum[] | Prisma.UtilisateurScalarFieldEnum;
    having?: Prisma.UtilisateurScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UtilisateurCountAggregateInputType | true;
    _min?: UtilisateurMinAggregateInputType;
    _max?: UtilisateurMaxAggregateInputType;
};
export type UtilisateurGroupByOutputType = {
    id: string;
    nom: string;
    prenom: string | null;
    email: string;
    googleId: string | null;
    telephone: string | null;
    motDePasse: string | null;
    resetPasswordToken: string | null;
    resetPasswordExpires: Date | null;
    role: $Enums.Role;
    estAgriculteur: boolean;
    photoUrl: string | null;
    adresse: string | null;
    estActif: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: UtilisateurCountAggregateOutputType | null;
    _min: UtilisateurMinAggregateOutputType | null;
    _max: UtilisateurMaxAggregateOutputType | null;
};
export type GetUtilisateurGroupByPayload<T extends UtilisateurGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UtilisateurGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UtilisateurGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UtilisateurGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UtilisateurGroupByOutputType[P]>;
}>>;
export type UtilisateurWhereInput = {
    AND?: Prisma.UtilisateurWhereInput | Prisma.UtilisateurWhereInput[];
    OR?: Prisma.UtilisateurWhereInput[];
    NOT?: Prisma.UtilisateurWhereInput | Prisma.UtilisateurWhereInput[];
    id?: Prisma.StringFilter<"Utilisateur"> | string;
    nom?: Prisma.StringFilter<"Utilisateur"> | string;
    prenom?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    email?: Prisma.StringFilter<"Utilisateur"> | string;
    googleId?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    telephone?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    motDePasse?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    resetPasswordToken?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    resetPasswordExpires?: Prisma.DateTimeNullableFilter<"Utilisateur"> | Date | string | null;
    role?: Prisma.EnumRoleFilter<"Utilisateur"> | $Enums.Role;
    estAgriculteur?: Prisma.BoolFilter<"Utilisateur"> | boolean;
    photoUrl?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    adresse?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    estActif?: Prisma.BoolFilter<"Utilisateur"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Utilisateur"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Utilisateur"> | Date | string;
    produits?: Prisma.ProduitListRelationFilter;
    participations?: Prisma.ParticipantListRelationFilter;
    messages?: Prisma.MessageListRelationFilter;
    sessionsBot?: Prisma.SessionChatbotListRelationFilter;
    avisDonnes?: Prisma.AvisListRelationFilter;
    avisRecus?: Prisma.AvisListRelationFilter;
    signalementsEnvoyes?: Prisma.SignalementListRelationFilter;
    signalementsRecus?: Prisma.SignalementListRelationFilter;
    signalementsTraites?: Prisma.SignalementListRelationFilter;
    historiques?: Prisma.HistoriqueListRelationFilter;
    depenses?: Prisma.DepenseListRelationFilter;
    recettes?: Prisma.RecetteListRelationFilter;
};
export type UtilisateurOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    prenom?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrder;
    googleId?: Prisma.SortOrderInput | Prisma.SortOrder;
    telephone?: Prisma.SortOrderInput | Prisma.SortOrder;
    motDePasse?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordExpires?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    estAgriculteur?: Prisma.SortOrder;
    photoUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    adresse?: Prisma.SortOrderInput | Prisma.SortOrder;
    estActif?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    produits?: Prisma.ProduitOrderByRelationAggregateInput;
    participations?: Prisma.ParticipantOrderByRelationAggregateInput;
    messages?: Prisma.MessageOrderByRelationAggregateInput;
    sessionsBot?: Prisma.SessionChatbotOrderByRelationAggregateInput;
    avisDonnes?: Prisma.AvisOrderByRelationAggregateInput;
    avisRecus?: Prisma.AvisOrderByRelationAggregateInput;
    signalementsEnvoyes?: Prisma.SignalementOrderByRelationAggregateInput;
    signalementsRecus?: Prisma.SignalementOrderByRelationAggregateInput;
    signalementsTraites?: Prisma.SignalementOrderByRelationAggregateInput;
    historiques?: Prisma.HistoriqueOrderByRelationAggregateInput;
    depenses?: Prisma.DepenseOrderByRelationAggregateInput;
    recettes?: Prisma.RecetteOrderByRelationAggregateInput;
};
export type UtilisateurWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    googleId?: string;
    AND?: Prisma.UtilisateurWhereInput | Prisma.UtilisateurWhereInput[];
    OR?: Prisma.UtilisateurWhereInput[];
    NOT?: Prisma.UtilisateurWhereInput | Prisma.UtilisateurWhereInput[];
    nom?: Prisma.StringFilter<"Utilisateur"> | string;
    prenom?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    telephone?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    motDePasse?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    resetPasswordToken?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    resetPasswordExpires?: Prisma.DateTimeNullableFilter<"Utilisateur"> | Date | string | null;
    role?: Prisma.EnumRoleFilter<"Utilisateur"> | $Enums.Role;
    estAgriculteur?: Prisma.BoolFilter<"Utilisateur"> | boolean;
    photoUrl?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    adresse?: Prisma.StringNullableFilter<"Utilisateur"> | string | null;
    estActif?: Prisma.BoolFilter<"Utilisateur"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Utilisateur"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Utilisateur"> | Date | string;
    produits?: Prisma.ProduitListRelationFilter;
    participations?: Prisma.ParticipantListRelationFilter;
    messages?: Prisma.MessageListRelationFilter;
    sessionsBot?: Prisma.SessionChatbotListRelationFilter;
    avisDonnes?: Prisma.AvisListRelationFilter;
    avisRecus?: Prisma.AvisListRelationFilter;
    signalementsEnvoyes?: Prisma.SignalementListRelationFilter;
    signalementsRecus?: Prisma.SignalementListRelationFilter;
    signalementsTraites?: Prisma.SignalementListRelationFilter;
    historiques?: Prisma.HistoriqueListRelationFilter;
    depenses?: Prisma.DepenseListRelationFilter;
    recettes?: Prisma.RecetteListRelationFilter;
}, "id" | "email" | "googleId">;
export type UtilisateurOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    prenom?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrder;
    googleId?: Prisma.SortOrderInput | Prisma.SortOrder;
    telephone?: Prisma.SortOrderInput | Prisma.SortOrder;
    motDePasse?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordExpires?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    estAgriculteur?: Prisma.SortOrder;
    photoUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    adresse?: Prisma.SortOrderInput | Prisma.SortOrder;
    estActif?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UtilisateurCountOrderByAggregateInput;
    _max?: Prisma.UtilisateurMaxOrderByAggregateInput;
    _min?: Prisma.UtilisateurMinOrderByAggregateInput;
};
export type UtilisateurScalarWhereWithAggregatesInput = {
    AND?: Prisma.UtilisateurScalarWhereWithAggregatesInput | Prisma.UtilisateurScalarWhereWithAggregatesInput[];
    OR?: Prisma.UtilisateurScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UtilisateurScalarWhereWithAggregatesInput | Prisma.UtilisateurScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Utilisateur"> | string;
    nom?: Prisma.StringWithAggregatesFilter<"Utilisateur"> | string;
    prenom?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    email?: Prisma.StringWithAggregatesFilter<"Utilisateur"> | string;
    googleId?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    telephone?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    motDePasse?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    resetPasswordToken?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    resetPasswordExpires?: Prisma.DateTimeNullableWithAggregatesFilter<"Utilisateur"> | Date | string | null;
    role?: Prisma.EnumRoleWithAggregatesFilter<"Utilisateur"> | $Enums.Role;
    estAgriculteur?: Prisma.BoolWithAggregatesFilter<"Utilisateur"> | boolean;
    photoUrl?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    adresse?: Prisma.StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    estActif?: Prisma.BoolWithAggregatesFilter<"Utilisateur"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string;
};
export type UtilisateurCreateInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateManyInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UtilisateurUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UtilisateurUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UtilisateurCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    prenom?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    googleId?: Prisma.SortOrder;
    telephone?: Prisma.SortOrder;
    motDePasse?: Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrder;
    resetPasswordExpires?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    estAgriculteur?: Prisma.SortOrder;
    photoUrl?: Prisma.SortOrder;
    adresse?: Prisma.SortOrder;
    estActif?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UtilisateurMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    prenom?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    googleId?: Prisma.SortOrder;
    telephone?: Prisma.SortOrder;
    motDePasse?: Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrder;
    resetPasswordExpires?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    estAgriculteur?: Prisma.SortOrder;
    photoUrl?: Prisma.SortOrder;
    adresse?: Prisma.SortOrder;
    estActif?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UtilisateurMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    prenom?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    googleId?: Prisma.SortOrder;
    telephone?: Prisma.SortOrder;
    motDePasse?: Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrder;
    resetPasswordExpires?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    estAgriculteur?: Prisma.SortOrder;
    photoUrl?: Prisma.SortOrder;
    adresse?: Prisma.SortOrder;
    estActif?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UtilisateurScalarRelationFilter = {
    is?: Prisma.UtilisateurWhereInput;
    isNot?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurNullableScalarRelationFilter = {
    is?: Prisma.UtilisateurWhereInput | null;
    isNot?: Prisma.UtilisateurWhereInput | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type UtilisateurCreateNestedOneWithoutProduitsInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutProduitsInput, Prisma.UtilisateurUncheckedCreateWithoutProduitsInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutProduitsInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutProduitsNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutProduitsInput, Prisma.UtilisateurUncheckedCreateWithoutProduitsInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutProduitsInput;
    upsert?: Prisma.UtilisateurUpsertWithoutProduitsInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutProduitsInput, Prisma.UtilisateurUpdateWithoutProduitsInput>, Prisma.UtilisateurUncheckedUpdateWithoutProduitsInput>;
};
export type UtilisateurCreateNestedOneWithoutParticipationsInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutParticipationsInput, Prisma.UtilisateurUncheckedCreateWithoutParticipationsInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutParticipationsInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutParticipationsNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutParticipationsInput, Prisma.UtilisateurUncheckedCreateWithoutParticipationsInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutParticipationsInput;
    upsert?: Prisma.UtilisateurUpsertWithoutParticipationsInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutParticipationsInput, Prisma.UtilisateurUpdateWithoutParticipationsInput>, Prisma.UtilisateurUncheckedUpdateWithoutParticipationsInput>;
};
export type UtilisateurCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutMessagesInput, Prisma.UtilisateurUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutMessagesInput, Prisma.UtilisateurUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutMessagesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutMessagesInput, Prisma.UtilisateurUpdateWithoutMessagesInput>, Prisma.UtilisateurUncheckedUpdateWithoutMessagesInput>;
};
export type UtilisateurCreateNestedOneWithoutSessionsBotInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSessionsBotInput, Prisma.UtilisateurUncheckedCreateWithoutSessionsBotInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSessionsBotInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutSessionsBotNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSessionsBotInput, Prisma.UtilisateurUncheckedCreateWithoutSessionsBotInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSessionsBotInput;
    upsert?: Prisma.UtilisateurUpsertWithoutSessionsBotInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutSessionsBotInput, Prisma.UtilisateurUpdateWithoutSessionsBotInput>, Prisma.UtilisateurUncheckedUpdateWithoutSessionsBotInput>;
};
export type UtilisateurCreateNestedOneWithoutAvisDonnesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisDonnesInput, Prisma.UtilisateurUncheckedCreateWithoutAvisDonnesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutAvisDonnesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurCreateNestedOneWithoutAvisRecusInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisRecusInput, Prisma.UtilisateurUncheckedCreateWithoutAvisRecusInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutAvisRecusInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutAvisDonnesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisDonnesInput, Prisma.UtilisateurUncheckedCreateWithoutAvisDonnesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutAvisDonnesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutAvisDonnesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutAvisDonnesInput, Prisma.UtilisateurUpdateWithoutAvisDonnesInput>, Prisma.UtilisateurUncheckedUpdateWithoutAvisDonnesInput>;
};
export type UtilisateurUpdateOneRequiredWithoutAvisRecusNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisRecusInput, Prisma.UtilisateurUncheckedCreateWithoutAvisRecusInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutAvisRecusInput;
    upsert?: Prisma.UtilisateurUpsertWithoutAvisRecusInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutAvisRecusInput, Prisma.UtilisateurUpdateWithoutAvisRecusInput>, Prisma.UtilisateurUncheckedUpdateWithoutAvisRecusInput>;
};
export type UtilisateurCreateNestedOneWithoutSignalementsEnvoyesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsEnvoyesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSignalementsEnvoyesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurCreateNestedOneWithoutSignalementsRecusInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsRecusInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsRecusInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSignalementsRecusInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurCreateNestedOneWithoutSignalementsTraitesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsTraitesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsTraitesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSignalementsTraitesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutSignalementsEnvoyesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsEnvoyesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSignalementsEnvoyesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutSignalementsEnvoyesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUpdateWithoutSignalementsEnvoyesInput>, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsEnvoyesInput>;
};
export type UtilisateurUpdateOneRequiredWithoutSignalementsRecusNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsRecusInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsRecusInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSignalementsRecusInput;
    upsert?: Prisma.UtilisateurUpsertWithoutSignalementsRecusInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutSignalementsRecusInput, Prisma.UtilisateurUpdateWithoutSignalementsRecusInput>, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsRecusInput>;
};
export type UtilisateurUpdateOneWithoutSignalementsTraitesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsTraitesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsTraitesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutSignalementsTraitesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutSignalementsTraitesInput;
    disconnect?: Prisma.UtilisateurWhereInput | boolean;
    delete?: Prisma.UtilisateurWhereInput | boolean;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutSignalementsTraitesInput, Prisma.UtilisateurUpdateWithoutSignalementsTraitesInput>, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsTraitesInput>;
};
export type UtilisateurCreateNestedOneWithoutHistoriquesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutHistoriquesInput, Prisma.UtilisateurUncheckedCreateWithoutHistoriquesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutHistoriquesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutHistoriquesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutHistoriquesInput, Prisma.UtilisateurUncheckedCreateWithoutHistoriquesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutHistoriquesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutHistoriquesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutHistoriquesInput, Prisma.UtilisateurUpdateWithoutHistoriquesInput>, Prisma.UtilisateurUncheckedUpdateWithoutHistoriquesInput>;
};
export type UtilisateurCreateNestedOneWithoutDepensesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutDepensesInput, Prisma.UtilisateurUncheckedCreateWithoutDepensesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutDepensesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutDepensesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutDepensesInput, Prisma.UtilisateurUncheckedCreateWithoutDepensesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutDepensesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutDepensesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutDepensesInput, Prisma.UtilisateurUpdateWithoutDepensesInput>, Prisma.UtilisateurUncheckedUpdateWithoutDepensesInput>;
};
export type UtilisateurCreateNestedOneWithoutRecettesInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutRecettesInput, Prisma.UtilisateurUncheckedCreateWithoutRecettesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutRecettesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
};
export type UtilisateurUpdateOneRequiredWithoutRecettesNestedInput = {
    create?: Prisma.XOR<Prisma.UtilisateurCreateWithoutRecettesInput, Prisma.UtilisateurUncheckedCreateWithoutRecettesInput>;
    connectOrCreate?: Prisma.UtilisateurCreateOrConnectWithoutRecettesInput;
    upsert?: Prisma.UtilisateurUpsertWithoutRecettesInput;
    connect?: Prisma.UtilisateurWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UtilisateurUpdateToOneWithWhereWithoutRecettesInput, Prisma.UtilisateurUpdateWithoutRecettesInput>, Prisma.UtilisateurUncheckedUpdateWithoutRecettesInput>;
};
export type UtilisateurCreateWithoutProduitsInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutProduitsInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutProduitsInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutProduitsInput, Prisma.UtilisateurUncheckedCreateWithoutProduitsInput>;
};
export type UtilisateurUpsertWithoutProduitsInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutProduitsInput, Prisma.UtilisateurUncheckedUpdateWithoutProduitsInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutProduitsInput, Prisma.UtilisateurUncheckedCreateWithoutProduitsInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutProduitsInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutProduitsInput, Prisma.UtilisateurUncheckedUpdateWithoutProduitsInput>;
};
export type UtilisateurUpdateWithoutProduitsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutProduitsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutParticipationsInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutParticipationsInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutParticipationsInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutParticipationsInput, Prisma.UtilisateurUncheckedCreateWithoutParticipationsInput>;
};
export type UtilisateurUpsertWithoutParticipationsInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutParticipationsInput, Prisma.UtilisateurUncheckedUpdateWithoutParticipationsInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutParticipationsInput, Prisma.UtilisateurUncheckedCreateWithoutParticipationsInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutParticipationsInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutParticipationsInput, Prisma.UtilisateurUncheckedUpdateWithoutParticipationsInput>;
};
export type UtilisateurUpdateWithoutParticipationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutParticipationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutMessagesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutMessagesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutMessagesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutMessagesInput, Prisma.UtilisateurUncheckedCreateWithoutMessagesInput>;
};
export type UtilisateurUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutMessagesInput, Prisma.UtilisateurUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutMessagesInput, Prisma.UtilisateurUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutMessagesInput, Prisma.UtilisateurUncheckedUpdateWithoutMessagesInput>;
};
export type UtilisateurUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutSessionsBotInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutSessionsBotInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutSessionsBotInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSessionsBotInput, Prisma.UtilisateurUncheckedCreateWithoutSessionsBotInput>;
};
export type UtilisateurUpsertWithoutSessionsBotInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSessionsBotInput, Prisma.UtilisateurUncheckedUpdateWithoutSessionsBotInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSessionsBotInput, Prisma.UtilisateurUncheckedCreateWithoutSessionsBotInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutSessionsBotInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSessionsBotInput, Prisma.UtilisateurUncheckedUpdateWithoutSessionsBotInput>;
};
export type UtilisateurUpdateWithoutSessionsBotInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutSessionsBotInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutAvisDonnesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutAvisDonnesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutAvisDonnesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisDonnesInput, Prisma.UtilisateurUncheckedCreateWithoutAvisDonnesInput>;
};
export type UtilisateurCreateWithoutAvisRecusInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutAvisRecusInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutAvisRecusInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisRecusInput, Prisma.UtilisateurUncheckedCreateWithoutAvisRecusInput>;
};
export type UtilisateurUpsertWithoutAvisDonnesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutAvisDonnesInput, Prisma.UtilisateurUncheckedUpdateWithoutAvisDonnesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisDonnesInput, Prisma.UtilisateurUncheckedCreateWithoutAvisDonnesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutAvisDonnesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutAvisDonnesInput, Prisma.UtilisateurUncheckedUpdateWithoutAvisDonnesInput>;
};
export type UtilisateurUpdateWithoutAvisDonnesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutAvisDonnesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUpsertWithoutAvisRecusInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutAvisRecusInput, Prisma.UtilisateurUncheckedUpdateWithoutAvisRecusInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutAvisRecusInput, Prisma.UtilisateurUncheckedCreateWithoutAvisRecusInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutAvisRecusInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutAvisRecusInput, Prisma.UtilisateurUncheckedUpdateWithoutAvisRecusInput>;
};
export type UtilisateurUpdateWithoutAvisRecusInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutAvisRecusInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutSignalementsEnvoyesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutSignalementsEnvoyesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutSignalementsEnvoyesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsEnvoyesInput>;
};
export type UtilisateurCreateWithoutSignalementsRecusInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutSignalementsRecusInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutSignalementsRecusInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsRecusInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsRecusInput>;
};
export type UtilisateurCreateWithoutSignalementsTraitesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutSignalementsTraitesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutSignalementsTraitesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsTraitesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsTraitesInput>;
};
export type UtilisateurUpsertWithoutSignalementsEnvoyesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsEnvoyesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsEnvoyesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutSignalementsEnvoyesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSignalementsEnvoyesInput, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsEnvoyesInput>;
};
export type UtilisateurUpdateWithoutSignalementsEnvoyesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutSignalementsEnvoyesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUpsertWithoutSignalementsRecusInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSignalementsRecusInput, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsRecusInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsRecusInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsRecusInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutSignalementsRecusInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSignalementsRecusInput, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsRecusInput>;
};
export type UtilisateurUpdateWithoutSignalementsRecusInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutSignalementsRecusInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUpsertWithoutSignalementsTraitesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSignalementsTraitesInput, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsTraitesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutSignalementsTraitesInput, Prisma.UtilisateurUncheckedCreateWithoutSignalementsTraitesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutSignalementsTraitesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutSignalementsTraitesInput, Prisma.UtilisateurUncheckedUpdateWithoutSignalementsTraitesInput>;
};
export type UtilisateurUpdateWithoutSignalementsTraitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutSignalementsTraitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutHistoriquesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutHistoriquesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutHistoriquesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutHistoriquesInput, Prisma.UtilisateurUncheckedCreateWithoutHistoriquesInput>;
};
export type UtilisateurUpsertWithoutHistoriquesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutHistoriquesInput, Prisma.UtilisateurUncheckedUpdateWithoutHistoriquesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutHistoriquesInput, Prisma.UtilisateurUncheckedCreateWithoutHistoriquesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutHistoriquesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutHistoriquesInput, Prisma.UtilisateurUncheckedUpdateWithoutHistoriquesInput>;
};
export type UtilisateurUpdateWithoutHistoriquesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutHistoriquesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutDepensesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutDepensesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutDepensesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutDepensesInput, Prisma.UtilisateurUncheckedCreateWithoutDepensesInput>;
};
export type UtilisateurUpsertWithoutDepensesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutDepensesInput, Prisma.UtilisateurUncheckedUpdateWithoutDepensesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutDepensesInput, Prisma.UtilisateurUncheckedCreateWithoutDepensesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutDepensesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutDepensesInput, Prisma.UtilisateurUncheckedUpdateWithoutDepensesInput>;
};
export type UtilisateurUpdateWithoutDepensesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutDepensesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurCreateWithoutRecettesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurUncheckedCreateWithoutRecettesInput = {
    id?: string;
    nom: string;
    prenom?: string | null;
    email: string;
    googleId?: string | null;
    telephone?: string | null;
    motDePasse?: string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | string | null;
    role?: $Enums.Role;
    estAgriculteur?: boolean;
    photoUrl?: string | null;
    adresse?: string | null;
    estActif?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    produits?: Prisma.ProduitUncheckedCreateNestedManyWithoutVendeurInput;
    participations?: Prisma.ParticipantUncheckedCreateNestedManyWithoutUtilisateurInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutExpediteurInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedCreateNestedManyWithoutUtilisateurInput;
    avisDonnes?: Prisma.AvisUncheckedCreateNestedManyWithoutAuteurInput;
    avisRecus?: Prisma.AvisUncheckedCreateNestedManyWithoutAgriculteurInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedCreateNestedManyWithoutAuteurInput;
    signalementsRecus?: Prisma.SignalementUncheckedCreateNestedManyWithoutCibleInput;
    signalementsTraites?: Prisma.SignalementUncheckedCreateNestedManyWithoutAdminInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutUtilisateurInput;
    depenses?: Prisma.DepenseUncheckedCreateNestedManyWithoutUtilisateurInput;
};
export type UtilisateurCreateOrConnectWithoutRecettesInput = {
    where: Prisma.UtilisateurWhereUniqueInput;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutRecettesInput, Prisma.UtilisateurUncheckedCreateWithoutRecettesInput>;
};
export type UtilisateurUpsertWithoutRecettesInput = {
    update: Prisma.XOR<Prisma.UtilisateurUpdateWithoutRecettesInput, Prisma.UtilisateurUncheckedUpdateWithoutRecettesInput>;
    create: Prisma.XOR<Prisma.UtilisateurCreateWithoutRecettesInput, Prisma.UtilisateurUncheckedCreateWithoutRecettesInput>;
    where?: Prisma.UtilisateurWhereInput;
};
export type UtilisateurUpdateToOneWithWhereWithoutRecettesInput = {
    where?: Prisma.UtilisateurWhereInput;
    data: Prisma.XOR<Prisma.UtilisateurUpdateWithoutRecettesInput, Prisma.UtilisateurUncheckedUpdateWithoutRecettesInput>;
};
export type UtilisateurUpdateWithoutRecettesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUpdateManyWithoutUtilisateurNestedInput;
};
export type UtilisateurUncheckedUpdateWithoutRecettesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    prenom?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    googleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    telephone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    motDePasse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpires?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    estAgriculteur?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    photoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adresse?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estActif?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    produits?: Prisma.ProduitUncheckedUpdateManyWithoutVendeurNestedInput;
    participations?: Prisma.ParticipantUncheckedUpdateManyWithoutUtilisateurNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutExpediteurNestedInput;
    sessionsBot?: Prisma.SessionChatbotUncheckedUpdateManyWithoutUtilisateurNestedInput;
    avisDonnes?: Prisma.AvisUncheckedUpdateManyWithoutAuteurNestedInput;
    avisRecus?: Prisma.AvisUncheckedUpdateManyWithoutAgriculteurNestedInput;
    signalementsEnvoyes?: Prisma.SignalementUncheckedUpdateManyWithoutAuteurNestedInput;
    signalementsRecus?: Prisma.SignalementUncheckedUpdateManyWithoutCibleNestedInput;
    signalementsTraites?: Prisma.SignalementUncheckedUpdateManyWithoutAdminNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutUtilisateurNestedInput;
    depenses?: Prisma.DepenseUncheckedUpdateManyWithoutUtilisateurNestedInput;
};
/**
 * Count Type UtilisateurCountOutputType
 */
export type UtilisateurCountOutputType = {
    produits: number;
    participations: number;
    messages: number;
    sessionsBot: number;
    avisDonnes: number;
    avisRecus: number;
    signalementsEnvoyes: number;
    signalementsRecus: number;
    signalementsTraites: number;
    historiques: number;
    depenses: number;
    recettes: number;
};
export type UtilisateurCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    produits?: boolean | UtilisateurCountOutputTypeCountProduitsArgs;
    participations?: boolean | UtilisateurCountOutputTypeCountParticipationsArgs;
    messages?: boolean | UtilisateurCountOutputTypeCountMessagesArgs;
    sessionsBot?: boolean | UtilisateurCountOutputTypeCountSessionsBotArgs;
    avisDonnes?: boolean | UtilisateurCountOutputTypeCountAvisDonnesArgs;
    avisRecus?: boolean | UtilisateurCountOutputTypeCountAvisRecusArgs;
    signalementsEnvoyes?: boolean | UtilisateurCountOutputTypeCountSignalementsEnvoyesArgs;
    signalementsRecus?: boolean | UtilisateurCountOutputTypeCountSignalementsRecusArgs;
    signalementsTraites?: boolean | UtilisateurCountOutputTypeCountSignalementsTraitesArgs;
    historiques?: boolean | UtilisateurCountOutputTypeCountHistoriquesArgs;
    depenses?: boolean | UtilisateurCountOutputTypeCountDepensesArgs;
    recettes?: boolean | UtilisateurCountOutputTypeCountRecettesArgs;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UtilisateurCountOutputType
     */
    select?: Prisma.UtilisateurCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountProduitsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProduitWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountParticipationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParticipantWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MessageWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountSessionsBotArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionChatbotWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountAvisDonnesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AvisWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountAvisRecusArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AvisWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountSignalementsEnvoyesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SignalementWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountSignalementsRecusArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SignalementWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountSignalementsTraitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SignalementWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountHistoriquesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HistoriqueWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountDepensesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DepenseWhereInput;
};
/**
 * UtilisateurCountOutputType without action
 */
export type UtilisateurCountOutputTypeCountRecettesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetteWhereInput;
};
export type UtilisateurSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nom?: boolean;
    prenom?: boolean;
    email?: boolean;
    googleId?: boolean;
    telephone?: boolean;
    motDePasse?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpires?: boolean;
    role?: boolean;
    estAgriculteur?: boolean;
    photoUrl?: boolean;
    adresse?: boolean;
    estActif?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    produits?: boolean | Prisma.Utilisateur$produitsArgs<ExtArgs>;
    participations?: boolean | Prisma.Utilisateur$participationsArgs<ExtArgs>;
    messages?: boolean | Prisma.Utilisateur$messagesArgs<ExtArgs>;
    sessionsBot?: boolean | Prisma.Utilisateur$sessionsBotArgs<ExtArgs>;
    avisDonnes?: boolean | Prisma.Utilisateur$avisDonnesArgs<ExtArgs>;
    avisRecus?: boolean | Prisma.Utilisateur$avisRecusArgs<ExtArgs>;
    signalementsEnvoyes?: boolean | Prisma.Utilisateur$signalementsEnvoyesArgs<ExtArgs>;
    signalementsRecus?: boolean | Prisma.Utilisateur$signalementsRecusArgs<ExtArgs>;
    signalementsTraites?: boolean | Prisma.Utilisateur$signalementsTraitesArgs<ExtArgs>;
    historiques?: boolean | Prisma.Utilisateur$historiquesArgs<ExtArgs>;
    depenses?: boolean | Prisma.Utilisateur$depensesArgs<ExtArgs>;
    recettes?: boolean | Prisma.Utilisateur$recettesArgs<ExtArgs>;
    _count?: boolean | Prisma.UtilisateurCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["utilisateur"]>;
export type UtilisateurSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nom?: boolean;
    prenom?: boolean;
    email?: boolean;
    googleId?: boolean;
    telephone?: boolean;
    motDePasse?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpires?: boolean;
    role?: boolean;
    estAgriculteur?: boolean;
    photoUrl?: boolean;
    adresse?: boolean;
    estActif?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["utilisateur"]>;
export type UtilisateurSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nom?: boolean;
    prenom?: boolean;
    email?: boolean;
    googleId?: boolean;
    telephone?: boolean;
    motDePasse?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpires?: boolean;
    role?: boolean;
    estAgriculteur?: boolean;
    photoUrl?: boolean;
    adresse?: boolean;
    estActif?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["utilisateur"]>;
export type UtilisateurSelectScalar = {
    id?: boolean;
    nom?: boolean;
    prenom?: boolean;
    email?: boolean;
    googleId?: boolean;
    telephone?: boolean;
    motDePasse?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpires?: boolean;
    role?: boolean;
    estAgriculteur?: boolean;
    photoUrl?: boolean;
    adresse?: boolean;
    estActif?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UtilisateurOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nom" | "prenom" | "email" | "googleId" | "telephone" | "motDePasse" | "resetPasswordToken" | "resetPasswordExpires" | "role" | "estAgriculteur" | "photoUrl" | "adresse" | "estActif" | "createdAt" | "updatedAt", ExtArgs["result"]["utilisateur"]>;
export type UtilisateurInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    produits?: boolean | Prisma.Utilisateur$produitsArgs<ExtArgs>;
    participations?: boolean | Prisma.Utilisateur$participationsArgs<ExtArgs>;
    messages?: boolean | Prisma.Utilisateur$messagesArgs<ExtArgs>;
    sessionsBot?: boolean | Prisma.Utilisateur$sessionsBotArgs<ExtArgs>;
    avisDonnes?: boolean | Prisma.Utilisateur$avisDonnesArgs<ExtArgs>;
    avisRecus?: boolean | Prisma.Utilisateur$avisRecusArgs<ExtArgs>;
    signalementsEnvoyes?: boolean | Prisma.Utilisateur$signalementsEnvoyesArgs<ExtArgs>;
    signalementsRecus?: boolean | Prisma.Utilisateur$signalementsRecusArgs<ExtArgs>;
    signalementsTraites?: boolean | Prisma.Utilisateur$signalementsTraitesArgs<ExtArgs>;
    historiques?: boolean | Prisma.Utilisateur$historiquesArgs<ExtArgs>;
    depenses?: boolean | Prisma.Utilisateur$depensesArgs<ExtArgs>;
    recettes?: boolean | Prisma.Utilisateur$recettesArgs<ExtArgs>;
    _count?: boolean | Prisma.UtilisateurCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UtilisateurIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UtilisateurIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UtilisateurPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Utilisateur";
    objects: {
        produits: Prisma.$ProduitPayload<ExtArgs>[];
        participations: Prisma.$ParticipantPayload<ExtArgs>[];
        messages: Prisma.$MessagePayload<ExtArgs>[];
        sessionsBot: Prisma.$SessionChatbotPayload<ExtArgs>[];
        avisDonnes: Prisma.$AvisPayload<ExtArgs>[];
        avisRecus: Prisma.$AvisPayload<ExtArgs>[];
        signalementsEnvoyes: Prisma.$SignalementPayload<ExtArgs>[];
        signalementsRecus: Prisma.$SignalementPayload<ExtArgs>[];
        signalementsTraites: Prisma.$SignalementPayload<ExtArgs>[];
        historiques: Prisma.$HistoriquePayload<ExtArgs>[];
        depenses: Prisma.$DepensePayload<ExtArgs>[];
        recettes: Prisma.$RecettePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        nom: string;
        prenom: string | null;
        email: string;
        googleId: string | null;
        telephone: string | null;
        motDePasse: string | null;
        resetPasswordToken: string | null;
        resetPasswordExpires: Date | null;
        role: $Enums.Role;
        estAgriculteur: boolean;
        photoUrl: string | null;
        adresse: string | null;
        estActif: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["utilisateur"]>;
    composites: {};
};
export type UtilisateurGetPayload<S extends boolean | null | undefined | UtilisateurDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload, S>;
export type UtilisateurCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UtilisateurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UtilisateurCountAggregateInputType | true;
};
export interface UtilisateurDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Utilisateur'];
        meta: {
            name: 'Utilisateur';
        };
    };
    /**
     * Find zero or one Utilisateur that matches the filter.
     * @param {UtilisateurFindUniqueArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UtilisateurFindUniqueArgs>(args: Prisma.SelectSubset<T, UtilisateurFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Utilisateur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UtilisateurFindUniqueOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UtilisateurFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UtilisateurFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Utilisateur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UtilisateurFindFirstArgs>(args?: Prisma.SelectSubset<T, UtilisateurFindFirstArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Utilisateur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UtilisateurFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UtilisateurFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Utilisateurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany()
     *
     * // Get first 10 Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UtilisateurFindManyArgs>(args?: Prisma.SelectSubset<T, UtilisateurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Utilisateur.
     * @param {UtilisateurCreateArgs} args - Arguments to create a Utilisateur.
     * @example
     * // Create one Utilisateur
     * const Utilisateur = await prisma.utilisateur.create({
     *   data: {
     *     // ... data to create a Utilisateur
     *   }
     * })
     *
     */
    create<T extends UtilisateurCreateArgs>(args: Prisma.SelectSubset<T, UtilisateurCreateArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Utilisateurs.
     * @param {UtilisateurCreateManyArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UtilisateurCreateManyArgs>(args?: Prisma.SelectSubset<T, UtilisateurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Utilisateurs and returns the data saved in the database.
     * @param {UtilisateurCreateManyAndReturnArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends UtilisateurCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UtilisateurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Utilisateur.
     * @param {UtilisateurDeleteArgs} args - Arguments to delete one Utilisateur.
     * @example
     * // Delete one Utilisateur
     * const Utilisateur = await prisma.utilisateur.delete({
     *   where: {
     *     // ... filter to delete one Utilisateur
     *   }
     * })
     *
     */
    delete<T extends UtilisateurDeleteArgs>(args: Prisma.SelectSubset<T, UtilisateurDeleteArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Utilisateur.
     * @param {UtilisateurUpdateArgs} args - Arguments to update one Utilisateur.
     * @example
     * // Update one Utilisateur
     * const utilisateur = await prisma.utilisateur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UtilisateurUpdateArgs>(args: Prisma.SelectSubset<T, UtilisateurUpdateArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Utilisateurs.
     * @param {UtilisateurDeleteManyArgs} args - Arguments to filter Utilisateurs to delete.
     * @example
     * // Delete a few Utilisateurs
     * const { count } = await prisma.utilisateur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UtilisateurDeleteManyArgs>(args?: Prisma.SelectSubset<T, UtilisateurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UtilisateurUpdateManyArgs>(args: Prisma.SelectSubset<T, UtilisateurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Utilisateurs and returns the data updated in the database.
     * @param {UtilisateurUpdateManyAndReturnArgs} args - Arguments to update many Utilisateurs.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends UtilisateurUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UtilisateurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Utilisateur.
     * @param {UtilisateurUpsertArgs} args - Arguments to update or create a Utilisateur.
     * @example
     * // Update or create a Utilisateur
     * const utilisateur = await prisma.utilisateur.upsert({
     *   create: {
     *     // ... data to create a Utilisateur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Utilisateur we want to update
     *   }
     * })
     */
    upsert<T extends UtilisateurUpsertArgs>(args: Prisma.SelectSubset<T, UtilisateurUpsertArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurCountArgs} args - Arguments to filter Utilisateurs to count.
     * @example
     * // Count the number of Utilisateurs
     * const count = await prisma.utilisateur.count({
     *   where: {
     *     // ... the filter for the Utilisateurs we want to count
     *   }
     * })
    **/
    count<T extends UtilisateurCountArgs>(args?: Prisma.Subset<T, UtilisateurCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UtilisateurCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UtilisateurAggregateArgs>(args: Prisma.Subset<T, UtilisateurAggregateArgs>): Prisma.PrismaPromise<GetUtilisateurAggregateType<T>>;
    /**
     * Group by Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends UtilisateurGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UtilisateurGroupByArgs['orderBy'];
    } : {
        orderBy?: UtilisateurGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UtilisateurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUtilisateurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Utilisateur model
     */
    readonly fields: UtilisateurFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Utilisateur.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UtilisateurClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    produits<T extends Prisma.Utilisateur$produitsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$produitsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    participations<T extends Prisma.Utilisateur$participationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$participationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParticipantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    messages<T extends Prisma.Utilisateur$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    sessionsBot<T extends Prisma.Utilisateur$sessionsBotArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$sessionsBotArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionChatbotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    avisDonnes<T extends Prisma.Utilisateur$avisDonnesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$avisDonnesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    avisRecus<T extends Prisma.Utilisateur$avisRecusArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$avisRecusArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    signalementsEnvoyes<T extends Prisma.Utilisateur$signalementsEnvoyesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$signalementsEnvoyesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    signalementsRecus<T extends Prisma.Utilisateur$signalementsRecusArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$signalementsRecusArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    signalementsTraites<T extends Prisma.Utilisateur$signalementsTraitesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$signalementsTraitesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    historiques<T extends Prisma.Utilisateur$historiquesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$historiquesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HistoriquePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    depenses<T extends Prisma.Utilisateur$depensesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$depensesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DepensePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    recettes<T extends Prisma.Utilisateur$recettesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Utilisateur$recettesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Utilisateur model
 */
export interface UtilisateurFieldRefs {
    readonly id: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly nom: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly prenom: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly email: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly googleId: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly telephone: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly motDePasse: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly resetPasswordToken: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly resetPasswordExpires: Prisma.FieldRef<"Utilisateur", 'DateTime'>;
    readonly role: Prisma.FieldRef<"Utilisateur", 'Role'>;
    readonly estAgriculteur: Prisma.FieldRef<"Utilisateur", 'Boolean'>;
    readonly photoUrl: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly adresse: Prisma.FieldRef<"Utilisateur", 'String'>;
    readonly estActif: Prisma.FieldRef<"Utilisateur", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Utilisateur", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Utilisateur", 'DateTime'>;
}
/**
 * Utilisateur findUnique
 */
export type UtilisateurFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: Prisma.UtilisateurWhereUniqueInput;
};
/**
 * Utilisateur findUniqueOrThrow
 */
export type UtilisateurFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: Prisma.UtilisateurWhereUniqueInput;
};
/**
 * Utilisateur findFirst
 */
export type UtilisateurFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: Prisma.UtilisateurOrderByWithRelationInput | Prisma.UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: Prisma.UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: Prisma.UtilisateurScalarFieldEnum | Prisma.UtilisateurScalarFieldEnum[];
};
/**
 * Utilisateur findFirstOrThrow
 */
export type UtilisateurFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: Prisma.UtilisateurOrderByWithRelationInput | Prisma.UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: Prisma.UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: Prisma.UtilisateurScalarFieldEnum | Prisma.UtilisateurScalarFieldEnum[];
};
/**
 * Utilisateur findMany
 */
export type UtilisateurFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateurs to fetch.
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: Prisma.UtilisateurOrderByWithRelationInput | Prisma.UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Utilisateurs.
     */
    cursor?: Prisma.UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: Prisma.UtilisateurScalarFieldEnum | Prisma.UtilisateurScalarFieldEnum[];
};
/**
 * Utilisateur create
 */
export type UtilisateurCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * The data needed to create a Utilisateur.
     */
    data: Prisma.XOR<Prisma.UtilisateurCreateInput, Prisma.UtilisateurUncheckedCreateInput>;
};
/**
 * Utilisateur createMany
 */
export type UtilisateurCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Utilisateurs.
     */
    data: Prisma.UtilisateurCreateManyInput | Prisma.UtilisateurCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Utilisateur createManyAndReturn
 */
export type UtilisateurCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * The data used to create many Utilisateurs.
     */
    data: Prisma.UtilisateurCreateManyInput | Prisma.UtilisateurCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Utilisateur update
 */
export type UtilisateurUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * The data needed to update a Utilisateur.
     */
    data: Prisma.XOR<Prisma.UtilisateurUpdateInput, Prisma.UtilisateurUncheckedUpdateInput>;
    /**
     * Choose, which Utilisateur to update.
     */
    where: Prisma.UtilisateurWhereUniqueInput;
};
/**
 * Utilisateur updateMany
 */
export type UtilisateurUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Utilisateurs.
     */
    data: Prisma.XOR<Prisma.UtilisateurUpdateManyMutationInput, Prisma.UtilisateurUncheckedUpdateManyInput>;
    /**
     * Filter which Utilisateurs to update
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number;
};
/**
 * Utilisateur updateManyAndReturn
 */
export type UtilisateurUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * The data used to update Utilisateurs.
     */
    data: Prisma.XOR<Prisma.UtilisateurUpdateManyMutationInput, Prisma.UtilisateurUncheckedUpdateManyInput>;
    /**
     * Filter which Utilisateurs to update
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number;
};
/**
 * Utilisateur upsert
 */
export type UtilisateurUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * The filter to search for the Utilisateur to update in case it exists.
     */
    where: Prisma.UtilisateurWhereUniqueInput;
    /**
     * In case the Utilisateur found by the `where` argument doesn't exist, create a new Utilisateur with this data.
     */
    create: Prisma.XOR<Prisma.UtilisateurCreateInput, Prisma.UtilisateurUncheckedCreateInput>;
    /**
     * In case the Utilisateur was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UtilisateurUpdateInput, Prisma.UtilisateurUncheckedUpdateInput>;
};
/**
 * Utilisateur delete
 */
export type UtilisateurDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter which Utilisateur to delete.
     */
    where: Prisma.UtilisateurWhereUniqueInput;
};
/**
 * Utilisateur deleteMany
 */
export type UtilisateurDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateurs to delete
     */
    where?: Prisma.UtilisateurWhereInput;
    /**
     * Limit how many Utilisateurs to delete.
     */
    limit?: number;
};
/**
 * Utilisateur.produits
 */
export type Utilisateur$produitsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Produit
     */
    select?: Prisma.ProduitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Produit
     */
    omit?: Prisma.ProduitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProduitInclude<ExtArgs> | null;
    where?: Prisma.ProduitWhereInput;
    orderBy?: Prisma.ProduitOrderByWithRelationInput | Prisma.ProduitOrderByWithRelationInput[];
    cursor?: Prisma.ProduitWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProduitScalarFieldEnum | Prisma.ProduitScalarFieldEnum[];
};
/**
 * Utilisateur.participations
 */
export type Utilisateur$participationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Participant
     */
    select?: Prisma.ParticipantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Participant
     */
    omit?: Prisma.ParticipantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ParticipantInclude<ExtArgs> | null;
    where?: Prisma.ParticipantWhereInput;
    orderBy?: Prisma.ParticipantOrderByWithRelationInput | Prisma.ParticipantOrderByWithRelationInput[];
    cursor?: Prisma.ParticipantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ParticipantScalarFieldEnum | Prisma.ParticipantScalarFieldEnum[];
};
/**
 * Utilisateur.messages
 */
export type Utilisateur$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: Prisma.MessageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Message
     */
    omit?: Prisma.MessageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageInclude<ExtArgs> | null;
    where?: Prisma.MessageWhereInput;
    orderBy?: Prisma.MessageOrderByWithRelationInput | Prisma.MessageOrderByWithRelationInput[];
    cursor?: Prisma.MessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MessageScalarFieldEnum | Prisma.MessageScalarFieldEnum[];
};
/**
 * Utilisateur.sessionsBot
 */
export type Utilisateur$sessionsBotArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionChatbot
     */
    select?: Prisma.SessionChatbotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SessionChatbot
     */
    omit?: Prisma.SessionChatbotOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionChatbotInclude<ExtArgs> | null;
    where?: Prisma.SessionChatbotWhereInput;
    orderBy?: Prisma.SessionChatbotOrderByWithRelationInput | Prisma.SessionChatbotOrderByWithRelationInput[];
    cursor?: Prisma.SessionChatbotWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionChatbotScalarFieldEnum | Prisma.SessionChatbotScalarFieldEnum[];
};
/**
 * Utilisateur.avisDonnes
 */
export type Utilisateur$avisDonnesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    where?: Prisma.AvisWhereInput;
    orderBy?: Prisma.AvisOrderByWithRelationInput | Prisma.AvisOrderByWithRelationInput[];
    cursor?: Prisma.AvisWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AvisScalarFieldEnum | Prisma.AvisScalarFieldEnum[];
};
/**
 * Utilisateur.avisRecus
 */
export type Utilisateur$avisRecusArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: Prisma.AvisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Avis
     */
    omit?: Prisma.AvisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AvisInclude<ExtArgs> | null;
    where?: Prisma.AvisWhereInput;
    orderBy?: Prisma.AvisOrderByWithRelationInput | Prisma.AvisOrderByWithRelationInput[];
    cursor?: Prisma.AvisWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AvisScalarFieldEnum | Prisma.AvisScalarFieldEnum[];
};
/**
 * Utilisateur.signalementsEnvoyes
 */
export type Utilisateur$signalementsEnvoyesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    where?: Prisma.SignalementWhereInput;
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    cursor?: Prisma.SignalementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Utilisateur.signalementsRecus
 */
export type Utilisateur$signalementsRecusArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    where?: Prisma.SignalementWhereInput;
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    cursor?: Prisma.SignalementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Utilisateur.signalementsTraites
 */
export type Utilisateur$signalementsTraitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    where?: Prisma.SignalementWhereInput;
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    cursor?: Prisma.SignalementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Utilisateur.historiques
 */
export type Utilisateur$historiquesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Historique
     */
    select?: Prisma.HistoriqueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Historique
     */
    omit?: Prisma.HistoriqueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.HistoriqueInclude<ExtArgs> | null;
    where?: Prisma.HistoriqueWhereInput;
    orderBy?: Prisma.HistoriqueOrderByWithRelationInput | Prisma.HistoriqueOrderByWithRelationInput[];
    cursor?: Prisma.HistoriqueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.HistoriqueScalarFieldEnum | Prisma.HistoriqueScalarFieldEnum[];
};
/**
 * Utilisateur.depenses
 */
export type Utilisateur$depensesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Depense
     */
    select?: Prisma.DepenseSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Depense
     */
    omit?: Prisma.DepenseOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DepenseInclude<ExtArgs> | null;
    where?: Prisma.DepenseWhereInput;
    orderBy?: Prisma.DepenseOrderByWithRelationInput | Prisma.DepenseOrderByWithRelationInput[];
    cursor?: Prisma.DepenseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DepenseScalarFieldEnum | Prisma.DepenseScalarFieldEnum[];
};
/**
 * Utilisateur.recettes
 */
export type Utilisateur$recettesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    where?: Prisma.RecetteWhereInput;
    orderBy?: Prisma.RecetteOrderByWithRelationInput | Prisma.RecetteOrderByWithRelationInput[];
    cursor?: Prisma.RecetteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RecetteScalarFieldEnum | Prisma.RecetteScalarFieldEnum[];
};
/**
 * Utilisateur without action
 */
export type UtilisateurDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
};
//# sourceMappingURL=Utilisateur.d.ts.map