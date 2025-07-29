package com.universe;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class RestfulWebApplication {

	public static void main(String[] args) {
		Dotenv dotenv = Dotenv.load();

		System.setProperty("DB_USERNAME", dotenv.get("DB_USERNAME"));
		System.setProperty("DB_PASSWORD", dotenv.get("DB_PASSWORD"));
		SpringApplication.run(RestfulWebApplication.class, args);

//		ConfigurableApplicationContext configurableApplicationContext =
//			SpringApplication.run(RestfulWebApplication.class, args);
//		FormRepository formRepository = configurableApplicationContext.getBean(FormRepository.class);
//		ApplicantRepository applicantRepository = configurableApplicationContext.getBean(ApplicantRepository.class);
//
//		Applicant applicant = new Applicant("A2@JAVA","1234","Syrian");
//		Form form = new Form(applicant,"Soft Eng",null,"some note");
//
//		applicantRepository.save(applicant);
//		formRepository.save(form);
	}

}
