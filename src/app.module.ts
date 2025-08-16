import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Skill } from "./skills/entities/skill.entity";
import { Education } from "./education/entities/education.entity";
import { Seeker } from "./seekers/entities/seeker.entity";
import { WorkExperience } from "./work-experience/entities/work-experience.entity";
import { Specialization } from "./specialization/entities/specialization.entity";
import { SeekerSkill } from "./seeker-skills/entities/seeker-skill.entity";
import { Category } from "./category/entities/category.entity";
import { SocialLink } from "./social-links/entities/social-link.entity";
import { SeekerSocialLink } from "./seeker-social-link/entities/seeker-social-link.entity";
import { CarModule } from "./car/car.module";
import { Car } from "./car/entities/car.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.PG_HOST,
      port: Number(process.env.PG_PORT),
      username: process.env.PG_USERNAME,
      password: process.env.PG_PASSWORD,
      database: process.env.PG_DB,
      autoLoadEntities: true,
      entities: [
        Skill,
        Education,
        Seeker,
        WorkExperience,
        Specialization,
        SeekerSkill,
        Category,
        SocialLink,
        SeekerSocialLink,
        Car,
      ],
      synchronize: true,
    }),
    CarModule,
  ],
})
export class AppModule {}
