CREATE TABLE "abscences" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "abscences_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"participant_id" integer,
	"activity_id" integer,
	"reason" varchar(255) NOT NULL,
	"note" varchar(255),
	"createdAt" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "activities" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "activities_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"title" varchar(255) NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "participants" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "participants_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"municipality" varchar(255) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "abscences" ADD CONSTRAINT "abscences_participant_id_participants_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "participants"("id");--> statement-breakpoint
ALTER TABLE "abscences" ADD CONSTRAINT "abscences_activity_id_activities_id_fkey" FOREIGN KEY ("activity_id") REFERENCES "activities"("id");