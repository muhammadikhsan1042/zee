import { indonesian } from "@shared/i18n";

type TypeTranslator = typeof indonesian;

export type KeyTranslation<ObjectType = TypeTranslator> =
{[Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
? `${Key}.${KeyTranslation<ObjectType[Key]>}`
: `${Key}`
}[keyof ObjectType & (string | number)];
